from django.db import models
from django.conf import settings
from academics.models import Batch


class Attendance(models.Model):
    STATUS = [("present", "Present"), ("absent", "Absent"), ("leave", "Leave")]

    student = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    batch = models.ForeignKey(Batch, on_delete=models.CASCADE, related_name="attendance_records")
    date = models.DateField()
    status = models.CharField(max_length=10, choices=STATUS)
    marked_by = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL,
        null=True, related_name="marked_attendance"
    )

    class Meta:
        constraints = [models.UniqueConstraint(fields=["student", "batch", "date"], name="unique_daily_attendance")]