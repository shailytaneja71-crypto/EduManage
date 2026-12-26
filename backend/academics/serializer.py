from rest_framework import serializers
from .models import Course, Batch, Enrollment


class CourseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Course
        fields = "__all__"


class BatchSerializer(serializers.ModelSerializer):
    class Meta:
        model = Batch
        fields = "__all__"


class EnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Enrollment
        fields = "__all__"

    def validate(self, attrs):
        request = self.context["request"]

        if not (request.user.is_superuser or request.user.role == "admin"):
            attrs["student"] = request.user

        return attrs