from rest_framework.routers import DefaultRouter
from .views import AssignmentViewSet, SubmissionViewSet, StudyMaterialViewSet

router = DefaultRouter()
router.register("assignments", AssignmentViewSet, basename="assignment")
router.register("submissions", SubmissionViewSet, basename="submission")
router.register("materials", StudyMaterialViewSet, basename="studymaterial")

urlpatterns = router.urls