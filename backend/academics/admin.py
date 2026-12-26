from django.contrib import admin
from .models import Course, Batch, Enrollment

admin.site.register(Course)
admin.site.register(Batch)
admin.site.register(Enrollment)