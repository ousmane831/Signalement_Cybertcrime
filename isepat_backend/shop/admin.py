from django.contrib import admin
from django.http import HttpResponse
from openpyxl import Workbook
from .models import Product, Order


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ("id", "name", "price", "department", "created_at")
    list_filter = ("department",)
    search_fields = ("name",)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "client_name",
        "client_phone",
        "department",
        "payment_method",
        "total",
        "created_at",
    )
    list_filter = ("department", "payment_method")
    search_fields = ("client_name", "client_phone")
    filter_horizontal = ("products",)
    actions = ["export_orders_xlsx"]

    def export_orders_xlsx(self, request, queryset):
        wb = Workbook()
        ws = wb.active
        ws.title = "Orders"
        ws.append(
            [
                "ID",
                "Client Name",
                "Client Phone",
                "Department",
                "Payment Method",
                "Products",
                "Total",
                "Created At",
            ]
        )
        for order in queryset:
            product_list = ", ".join(f"{p.name} ({p.price})" for p in order.products.all())
            ws.append(
                [
                    order.id,
                    order.client_name,
                    order.client_phone,
                    order.department,
                    order.payment_method,
                    product_list,
                    float(order.total),
                    order.created_at.strftime("%Y-%m-%d %H:%M:%S"),
                ]
            )

        response = HttpResponse(
            content_type=(
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            )
        )
        response["Content-Disposition"] = 'attachment; filename="orders.xlsx"'
        wb.save(response)
        return response

    export_orders_xlsx.short_description = "Exporter la sélection en Excel"
