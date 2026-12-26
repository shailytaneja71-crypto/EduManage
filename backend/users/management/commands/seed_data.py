from datetime import date

from django.core.management.base import BaseCommand

from academics.models import Batch, Course
from users.models import User


class Command(BaseCommand):
    help = "Seed dummy students, teachers, courses, and batches"

    def handle(self, *args, **options):
        for index in range(1, 11):
            user, _ = User.objects.get_or_create(
                username=f"student{index}",
                defaults={
                    "first_name": f"Student",
                    "last_name": f"{index}",
                    "email": f"student{index}@edumanage.local",
                    "phone": f"900000{index:04d}",
                    "role": "student",
                },
            )
            if not user.has_usable_password():
                user.set_password("Student@123")
                user.save(update_fields=["password"])

        teachers = []
        for index in range(1, 6):
            user, _ = User.objects.get_or_create(
                username=f"teacher{index}",
                defaults={
                    "first_name": "Teacher",
                    "last_name": f"{index}",
                    "email": f"teacher{index}@edumanage.local",
                    "phone": f"910000{index:04d}",
                    "role": "teacher",
                },
            )
            if not user.has_usable_password():
                user.set_password("Teacher@123")
                user.save(update_fields=["password"])
            teachers.append(user)

        course_names = [
            ("Mathematics", "Core mathematics course", "1 year", "12000"),
            ("Science", "General science course", "1 year", "13000"),
            ("English", "English language and literature", "1 year", "10000"),
            ("Computer Science", "Programming and computer fundamentals", "1 year", "15000"),
        ]
        courses = []
        for name, description, duration, fees in course_names:
            course, _ = Course.objects.get_or_create(
                name=name,
                defaults={
                    "description": description,
                    "duration": duration,
                    "fees": fees,
                },
            )
            courses.append(course)

        for index, course in enumerate(courses, start=1):
            Batch.objects.get_or_create(
                name=f"{course.name} - Batch {index}",
                course=course,
                defaults={
                    "teacher": teachers[index - 1],
                    "start_date": date(2026, 1, index),
                },
            )

        self.stdout.write(self.style.SUCCESS(
            "Seeded 10 students, 5 teachers, 4 courses, and 4 batches."
        ))
