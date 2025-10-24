from django.urls import path
from .views import (
    ProductListCreateView,
    ProductByDepartmentView,
    OrderListCreateView,
)

urlpatterns = [
    path("products/", ProductListCreateView.as_view(), name="product-list-create"),
    path(
        "products/<str:department>/",
        ProductByDepartmentView.as_view(),
        name="product-by-department",
    ),
    path("orders/", OrderListCreateView.as_view(), name="order-list-create"),
]
