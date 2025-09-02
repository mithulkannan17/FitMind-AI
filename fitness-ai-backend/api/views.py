import random
from django.db.models import Q
from rest_framework import generics, status
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (Activity, FitnessActivity, Food, Injury, Profile, User,
                     TrainingCategory)
from .serializers import (ActivitySerializer, FitnessActivitySerializer, FoodSerializer,
                          InjurySerializer, ProfileSerializer, UserSerializer,
                          TrainingCategorySerializer)


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = UserSerializer

class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        profile, created = Profile.objects.get_or_create(user=self.request.user)
        return profile

class ActivityListCreateView(generics.ListCreateAPIView):
    serializer_class = ActivitySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Activity.objects.filter(user=self.request.user).order_by('-date')

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class FitnessPlanView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        try:
            profile = Profile.objects.get(user=request.user)
            goal = profile.goal

            if goal == 'muscle_gain':
                plan_structure = {'Strength': 4, 'Cardio': 1, 'Sport': 1}
            elif goal == 'fat_loss':
                plan_structure = {'Strength': 3, 'Cardio': 3, 'Flexibility': 1}
            else:
                plan_structure = {'Strength': 3, 'Cardio': 2, 'Sport': 1}

            generated_plan = []
            for category, count in plan_structure.items():
                activities = list(FitnessActivity.objects.filter(category=category))
                if len(activities) >= count:
                    generated_plan.extend(random.sample(activities, count))

            serializer = FitnessActivitySerializer(generated_plan, many=True)
            return Response(serializer.data)
        except Profile.DoesNotExist:
            return Response({'error': 'User profile not found.'}, status=status.HTTP_404_NOT_FOUND)
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class InjuryCheckView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, *args, **kwargs):
        symptoms = request.data.get('symptoms', [])
        body_part = request.data.get('body_part', '')

        if not body_part:
            return Response({'error': 'A body_part is required.'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            possible_injuries = Injury.objects.filter(affected_part__icontains=body_part)

            if not possible_injuries.exists():
                return Response({ 'message': f"No injuries found for '{body_part}' in our database." })

            if symptoms:
                query = Q()
                for symptom in symptoms:
                    query |= Q(symptoms__icontains=symptom)
                matches = possible_injuries.filter(query)

                if matches.exists():
                    serializer = InjurySerializer(matches, many=True)
                    return Response(serializer.data)

            serializer = InjurySerializer(possible_injuries, many=True)
            return Response({
                "message": f"No direct match found. Here are possible injuries for '{body_part}':",
                "possible_injuries": serializer.data
            })
        except Exception as e:
            return Response({'error': str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

class SupplementRecommendationView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        try:
            profile = Profile.objects.get(user=request.user)
            recommendations = []

            if profile.weight and profile.goal in ['muscle_gain', 'fat_loss']:
                protein_dosage = round(profile.weight * 1.6, 0)
                recommendations.append({
                    "name": "Whey Protein",
                    "dosage": f"{protein_dosage}g daily",
                    "details": "Mix one scoop with 250ml of water or milk. Best taken within 30 minutes post-workout."
                })

            if profile.goal == 'muscle_gain':
                recommendations.append({
                    "name": "Creatine Monohydrate",
                    "dosage": "5g daily",
                    "details": "Mix 5g with water or juice. Can be taken anytime. Stay hydrated."
                })

            recommendations.append({
                "name": "Multivitamin",
                "dosage": "1 tablet daily",
                "details": "Take one tablet with your first meal of the day."
            })

            return Response(recommendations)
        except Profile.DoesNotExist:
            return Response({'error': 'User profile not found.'}, status=status.HTTP_404_NOT_FOUND)

class FoodRecommendationView(generics.ListAPIView):
    serializer_class = FoodSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Food.objects.all()
        food_type = self.request.query_params.get('type')
        if food_type in ['veg', 'non-veg']:
            queryset = queryset.filter(type=food_type)
        return queryset

class TrainingListView(generics.ListAPIView):
    queryset = TrainingCategory.objects.all()
    serializer_class = TrainingCategorySerializer
    permission_classes = [IsAuthenticated]

class NutritionSummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, *args, **kwargs):
        try:
            profile = Profile.objects.get(user=request.user)

            if not all([profile.weight, profile.height, profile.age]):
                 return Response({'error': 'Profile is incomplete. Please provide weight, height, and age.'}, status=status.HTTP_400_BAD_REQUEST)

            bmr = 10 * profile.weight + 6.25 * profile.height - 5 * profile.age + 5

            if profile.activityLevel == 'active':
                maintenance_calories = bmr * 1.55
            else:
                maintenance_calories = bmr * 1.2

            if profile.goal == 'fat_loss':
                target_calories = maintenance_calories - 500
            elif profile.goal == 'muscle_gain':
                target_calories = maintenance_calories + 500
            else:
                target_calories = maintenance_calories

            protein = (target_calories * 0.30) / 4
            carbs = (target_calories * 0.40) / 4
            fat = (target_calories * 0.30) / 9

            summary = {
                'target_calories': round(target_calories),
                'protein': round(protein),
                'carbs': round(carbs),
                'fat': round(fat)
            }

            return Response(summary)
        except Profile.DoesNotExist:
            return Response({'error': 'User profile not found.'}, status=status.HTTP_404_NOT_FOUND)