from django.db import models
from django.conf import settings


class Course(models.Model):
    name = models.CharField(max_length=120)
    description = models.TextField(blank=True)
    duration = models.CharField(max_length=60)
    fees = models.DecimalField(
        max_digits=10, decimal_places=2, default=0
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name


class Batch(models.Model):
    name = models.CharField(max_length=120)
    course = models.ForeignKey(
        Course,
        on_delete=models.CASCADE,
        related_name="batches"
    )
    teacher = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="teaching_batches"
    )
    start_date = models.DateField(null=True, blank=True)

    def __str__(self):
        return self.name


class Enrollment(models.Model):
    student = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="enrollments"
    )
    batch = models.ForeignKey(
        Batch,
        on_delete=models.CASCADE,
        related_name="enrollments"
    )
    enrolled_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(
                fields=["student", "batch"],
                name="unique_student_batch"
            )
        ]

    def __str__(self):
        return f"{self.student} - {self.batch}"