from django.urls import path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)
from .views import (
    RegisterView,
    ProfileView,
    ActivityListCreateView,
    FitnessPlanView,
    InjuryCheckView,
    SupplementRecommendationView,
    FoodRecommendationView,
    TrainingListView,
    NutritionSummaryView
)

urlpatterns = [
    # Auth
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    # Core Features
    path('profile/', ProfileView.as_view(), name='profile'),
    path('activities/', ActivityListCreateView.as_view(), name='activity-list-create'),
    path('fitness-plan/', FitnessPlanView.as_view(), name='fitness-plan'),
    path('injury-check/', InjuryCheckView.as_view(), name='injury-check'),
    path('training/', TrainingListView.as_view(), name='training-list'),

    # Nutrition
    path('supplement-recommendations/', SupplementRecommendationView.as_view(), name='supplement-recommendations'),
    path('food-recommendations/', FoodRecommendationView.as_view(), name='food-recommendations'),
    path('nutrition-summary/', NutritionSummaryView.as_view(), name='nutrition-summary'),
]