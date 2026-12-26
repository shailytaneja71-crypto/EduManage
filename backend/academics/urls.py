from rest_framework.routers import DefaultRouter

from .views import BatchViewSet, CourseViewSet, EnrollmentViewSet


router = DefaultRouter()
router.register("courses", CourseViewSet, basename="course")
router.register("batches", BatchViewSet, basename="batch")
router.register("enrollments", EnrollmentViewSet, basename="enrollment")

urlpatterns = router.urls
