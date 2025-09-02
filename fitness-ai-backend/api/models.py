# api/models.py
from django.db import models
from django.contrib.auth.models import AbstractUser

class User(AbstractUser):
    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = ['email']

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    age = models.IntegerField(null=True, blank=True)
    weight = models.FloatField(null=True, blank=True)
    height = models.FloatField(null=True, blank=True)
    goal = models.CharField(max_length=100, default='muscle_gain')
    activityLevel = models.CharField(max_length=100, default='active')
    first_name = models.CharField(max_length=100, blank=True)
    last_name = models.CharField(max_length=100, blank=True)
    gender = models.CharField(max_length=50, blank=True)

    def __str__(self):
        return self.user.username

class Activity(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    duration = models.IntegerField()
    date = models.DateField()
    notes = models.TextField(blank=True, null=True)

    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f'{self.name} by {self.user.username}'
    
class Food(models.Model):
    food_name = models.CharField(max_length=100, unique=True)
    type = models.CharField(max_length=50)
    calories = models.IntegerField()
    protein = models.FloatField()
    carbs = models.FloatField()
    fat = models.FloatField()
    serving_size = models.CharField(max_length=50)

    def __str__(self):
        return self.food_name

class Injury(models.Model):
    injury_name = models.CharField(max_length=100, unique=True)
    affected_part = models.CharField(max_length=100)
    symptoms = models.TextField() 
    first_aid = models.TextField()
    treatment_type = models.CharField(max_length=100)

    def __str__(self):
        return self.injury_name

class FitnessActivity(models.Model):
    activity_name = models.CharField(max_length=100, unique=True)
    category = models.CharField(max_length=50)
    intensity = models.CharField(max_length=50)
    description = models.TextField()
    target_muscles = models.TextField()

    def __str__(self):
        return self.activity_name

class TrainingCategory(models.Model):
    name = models.CharField(max_length=100, unique=True)
    category_type = models.CharField(max_length=50)
    
    def __str__(self):
        return self.name

class Workout(models.Model):
    training_category = models.ForeignKey(TrainingCategory, related_name='workouts', on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    
    def __str__(self):
        return self.name

class Exercise(models.Model):
    workout = models.ForeignKey(Workout, related_name='exercises', on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    description = models.TextField()
    target_muscles = models.CharField(max_length=200)
    
    def __str__(self):
        return self.name