from django.db import models


class Product(models.Model):
    DEPARTMENT_CHOICES = [
        ("Informatique", "Informatique"),
        ("Automobile", "Automobile"),
    ]

    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    department = models.CharField(max_length=20, choices=DEPARTMENT_CHOICES)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:  # pragma: no cover - simple repr
        return f"{self.name} ({self.department})"


class Order(models.Model):
    DEPARTMENT_CHOICES = [
        ("Informatique", "Informatique"),
        ("Automobile", "Automobile"),
    ]

    client_name = models.CharField(max_length=100)
    client_phone = models.CharField(max_length=20)
    department = models.CharField(max_length=20, choices=DEPARTMENT_CHOICES)
    payment_method = models.CharField(max_length=50)
    products = models.ManyToManyField(Product, related_name="orders")
    total = models.DecimalField(max_digits=10, decimal_places=2)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self) -> str:  # pragma: no cover - simple repr
        return f"Order #{self.pk} - {self.client_name}"
