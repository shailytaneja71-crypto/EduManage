from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from users.permissions import IsAdminRole
from .models import FeePayment
from .serializers import FeePaymentSerializer


class FeePaymentViewSet(viewsets.ModelViewSet):
    serializer_class = FeePaymentSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        qs = FeePayment.objects.select_related("student", "course")
        u = self.request.user
        if u.is_superuser or u.role == "admin":
            return qs
        return qs.filter(student=u)

    def get_permissions(self):
        return [IsAdminRole()] if self.action in ["create", "update", "partial_update", "destroy"] else [IsAuthenticated()]