import json
from django.core.management.base import BaseCommand
from django.conf import settings
from api.models import Food, Injury, TrainingCategory, Workout, Exercise

class Command(BaseCommand):
    help = 'Uploads data from JSON files to the database'

    def handle(self, *args, **kwargs):
       

        # Upload Training Data
        self.stdout.write('Uploading training data...')
        TrainingCategory.objects.all().delete()
        data_dir = settings.BASE_DIR / 'api' / 'datasets'
        with open(data_dir / 'fitness_activities.json', 'r', encoding='utf-8') as f:
            training_data = json.load(f)
            for category_data in training_data:
                category, _ = TrainingCategory.objects.get_or_create(
                    name=category_data['name'],
                    category_type=category_data['category']
                )
                for workout_data in category_data['workouts']:
                    workout, _ = Workout.objects.get_or_create(
                        training_category=category,
                        name=workout_data['name']
                    )
                    for exercise_data in workout_data['sub_workouts']:
                        Exercise.objects.create(
                            workout=workout,
                            name=exercise_data['name'],
                            description=exercise_data['description'],
                            target_muscles=exercise_data['target_muscles']
                        )
        self.stdout.write(self.style.SUCCESS('Training data uploaded successfully.'))