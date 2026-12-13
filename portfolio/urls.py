from django.contrib import admin
from django.urls import path
from myportfolio import views

urlpatterns = [
    path('admin/', admin.site.urls),

    path('', views.home, name='home'),

    path('work/', views.work, name='work'),

    path('about_me/', views.about_me, name='about_me'),

    path('media/', views.media, name='media'),

    path('contact_me/', views.contact_me, name='contact_me'),
]
