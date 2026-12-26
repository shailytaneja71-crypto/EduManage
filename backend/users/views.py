from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView
from users.permissions import IsAdminRole, IsTeacherOrAdmin
from .models import Assignment, Submission, StudyMaterial
from .serializer import UserSerializer
from .serializers import AssignmentSerializer, SubmissionSerializer, StudyMaterialSerializer


class ProfileView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({
            "id": request.user.id,
            "username": request.user.username,
            "email": request.user.email,
            "role": request.user.role,
        })


class StudentListView(APIView):
    permission_classes = [IsAdminRole]

    def get(self, request):
        users = request.user.__class__.objects.filter(role="student").order_by("username")
        return Response(UserSerializer(users, many=True).data)


class TeacherListView(APIView):
    permission_classes = [IsAdminRole]

    def get(self, request):
        users = request.user.__class__.objects.filter(role="teacher").order_by("username")
        return Response(UserSerializer(users, many=True).data)


class AssignmentViewSet(viewsets.ModelViewSet):
    serializer_class = AssignmentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Assignment.objects.select_related("batch", "batch__course")
        u = self.request.user
        if u.is_superuser or u.role == "admin": return qs
        if u.role == "teacher": return qs.filter(batch__teacher=u)
        return qs.filter(batch__enrollments__student=u).distinct()

    def get_permissions(self):
        return [IsTeacherOrAdmin()] if self.action in ["create", "update", "partial_update", "destroy"] else [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(created_by=self.request.user)


class SubmissionViewSet(viewsets.ModelViewSet):
    serializer_class = SubmissionSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = Submission.objects.select_related("assignment", "student")
        u = self.request.user
        if u.is_superuser or u.role == "admin": return qs
        if u.role == "teacher": return qs.filter(assignment__batch__teacher=u)
        return qs.filter(student=u)

    def perform_create(self, serializer):
        serializer.save(student=self.request.user)

    def get_permissions(self):
        if self.action in ["update", "partial_update"]:
            return [IsTeacherOrAdmin()]
        return [IsAuthenticated()]


class StudyMaterialViewSet(viewsets.ModelViewSet):
    serializer_class = StudyMaterialSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = StudyMaterial.objects.select_related("batch")
        u = self.request.user
        if u.is_superuser or u.role == "admin": return qs
        if u.role == "teacher": return qs.filter(batch__teacher=u)
        return qs.filter(batch__enrollments__student=u).distinct()

    def get_permissions(self):
        return [IsTeacherOrAdmin()] if self.action in ["create", "update", "partial_update", "destroy"] else [IsAuthenticated()]

    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)