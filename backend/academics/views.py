from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from users.permissions import IsAdminRole
from .models import Course, Batch, Enrollment
from .serializers import CourseSerializer, BatchSerializer, EnrollmentSerializer


class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all().order_by("-created_at")
    serializer_class = CourseSerializer
    permission_classes = [IsAuthenticated]

    def get_permissions(self):
        return [IsAdminRole()] if self.action in ["create", "update", "partial_update", "destroy"] else [IsAuthenticated()]


class BatchViewSet(viewsets.ModelViewSet):
    queryset = Batch.objects.select_related("course", "teacher").all()
    serializer_class = BatchSerializer
    permission_classes = [IsAuthenticated]

    def get_permissions(self):
        return [IsAdminRole()] if self.action in ["create", "update", "partial_update", "destroy"] else [IsAuthenticated()]


class EnrollmentViewSet(viewsets.ModelViewSet):
    serializer_class = EnrollmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Enrollment.objects.select_related("student", "batch", "batch__course")

        if self.request.user.is_superuser or self.request.user.role == "admin":
            return qs

        if self.request.user.role == "teacher":
            return qs.filter(batch__teacher=self.request.user)

        return qs.filter(student=self.request.user)

    def get_permissions(self):
        return [IsAdminRole()] if self.action in ["destroy"] else [IsAuthenticated()]