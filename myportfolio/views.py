from django.shortcuts import render

# Create your views here.

def home(request):
    return render(request, 'portfolio/index.html')

def work(request):
    return render(request, 'portfolio/work.html')

def about_me(request):
    return render(request, 'portfolio/about_me.html')

def contact_me(request):
    return render(request, 'portfolio/contact_me.html')

def media(request):
    return render(request, 'portfolio/media.html')
