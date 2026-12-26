from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from users.permissions import IsTeacherOrAdmin
from .models import Attendance
from .serializers import AttendanceSerializer


class AttendanceViewSet(viewsets.ModelViewSet):
    serializer_class = AttendanceSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Attendance.objects.select_related("student", "batch")
        u = self.request.user

        if u.is_superuser or u.role == "admin":
            return qs
        if u.role == "teacher":
            return qs.filter(batch__teacher=u)
        return qs.filter(student=u)

    def get_permissions(self):
        return [IsTeacherOrAdmin()] if self.action in ["create", "update", "partial_update", "destroy"] else [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(marked_by=self.request.user)