from typing import Any
from django.db.models import QuerySet
from rest_framework import generics, status
from rest_framework.response import Response
from rest_framework.request import Request

from .models import Product, Order
from .serializers import ProductSerializer, OrderSerializer


class ProductListCreateView(generics.ListCreateAPIView):
    queryset: QuerySet[Product] = Product.objects.all().order_by("-created_at")
    serializer_class = ProductSerializer


class ProductByDepartmentView(generics.ListAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self) -> QuerySet[Product]:
        department = self.kwargs.get("department")
        return Product.objects.filter(department=department).order_by("-created_at")


class OrderListCreateView(generics.ListCreateAPIView):
    queryset: QuerySet[Order] = Order.objects.all().order_by("-created_at")
    serializer_class = OrderSerializer

    def create(self, request: Request, *args: Any, **kwargs: Any) -> Response:
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        order = serializer.save()
        headers = self.get_success_headers(serializer.data)
        return Response(
            {"message": "Commande enregistrée avec succès", "order_id": order.id},
            status=status.HTTP_201_CREATED,
            headers=headers,
        )
