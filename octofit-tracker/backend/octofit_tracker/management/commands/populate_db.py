from django.core.management.base import BaseCommand
from octofit_tracker.models import User, Team, Activity, Leaderboard, Workout
from django.utils import timezone

class Command(BaseCommand):
    help = 'Populate the octofit_db database with test data'

    def handle(self, *args, **kwargs):
        # Clear existing data
        Activity.objects.all().delete()
        Leaderboard.objects.all().delete()
        Workout.objects.all().delete()
        User.objects.all().delete()
        Team.objects.all().delete()

        # Create Teams
        marvel = Team.objects.create(name='marvel', description='Marvel superheroes')
        dc = Team.objects.create(name='dc', description='DC superheroes')

        # Create Users
        users = [
            User(email='tony@stark.com', username='IronMan', is_superhero=True, team='marvel'),
            User(email='steve@rogers.com', username='CaptainAmerica', is_superhero=True, team='marvel'),
            User(email='bruce@wayne.com', username='Batman', is_superhero=True, team='dc'),
            User(email='clark@kent.com', username='Superman', is_superhero=True, team='dc'),
        ]
        for user in users:
            user.save()

        # Create Activities
        Activity.objects.create(user=users[0], activity_type='run', duration=30, date=timezone.now().date())
        Activity.objects.create(user=users[1], activity_type='cycle', duration=45, date=timezone.now().date())
        Activity.objects.create(user=users[2], activity_type='swim', duration=25, date=timezone.now().date())
        Activity.objects.create(user=users[3], activity_type='yoga', duration=60, date=timezone.now().date())

        # Create Leaderboard
        Leaderboard.objects.create(user=users[0], points=100)
        Leaderboard.objects.create(user=users[1], points=80)
        Leaderboard.objects.create(user=users[2], points=120)
        Leaderboard.objects.create(user=users[3], points=110)

        # Create Workouts
        Workout.objects.create(name='Pushups', description='Do 20 pushups', suggested_for='marvel')
        Workout.objects.create(name='Situps', description='Do 30 situps', suggested_for='dc')

        self.stdout.write(self.style.SUCCESS('octofit_db populated with test data!'))
