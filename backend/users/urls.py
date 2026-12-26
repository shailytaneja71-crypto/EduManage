from django.urls import path
from rest_framework_simplejwt.views import TokenObtainPairView

from rest_framework.routers import DefaultRouter
from .views import (
    AssignmentViewSet,
    ProfileView,
    StudentListView,
    TeacherListView,
    SubmissionViewSet,
    StudyMaterialViewSet,
)

router = DefaultRouter()
router.register("assignments", AssignmentViewSet, basename="assignment")
router.register("submissions", SubmissionViewSet, basename="submission")
router.register("materials", StudyMaterialViewSet, basename="studymaterial")

urlpatterns = [
    path("login/", TokenObtainPairView.as_view(), name="login"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("students/", StudentListView.as_view(), name="students"),
    path("teachers/", TeacherListView.as_view(), name="teachers"),
] + router.urls