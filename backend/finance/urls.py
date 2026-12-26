from rest_framework.routers import DefaultRouter
from .views import FeePaymentViewSet

router = DefaultRouter()
router.register("fees", FeePaymentViewSet, basename="feepayment")

urlpatterns = router.urls44