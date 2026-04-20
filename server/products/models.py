from django.db import models

class Product(models.Model):
    CATEGORY_CHOICES = [
        ('T-shirts', 'T-shirts'),
        ('Shorts', 'Shorts'),
        ('Shirts', 'Shirts'),
        ('Hoodie', 'Hoodie'),
        ('Jeans', 'Jeans'),
    ]

    DRESS_STYLE_CHOICES = [
        ('Casual', 'Casual'),
        ('Formal', 'Formal'),
        ('Party', 'Party'),
        ('Gym', 'Gym'),
    ]

    name = models.CharField(max_length=255)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    image = models.URLField(blank=True, null=True)
    category = models.CharField(max_length=100, choices=CATEGORY_CHOICES)
    dress_style = models.CharField(max_length=100, choices=DRESS_STYLE_CHOICES, blank=True, null=True)
    rating = models.DecimalField(max_digits=3, decimal_places=1, default=4.5)
    stock = models.IntegerField(default=0)
    is_new = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name