from django.urls import path
from .views import home_view
from . import views  
from . import aiagent

urlpatterns = [
    path('', home_view, name='home'),
    path('services/', views.services, name='services'),
    path('projects/', views.projects, name='projects'),
    path('about/', views.about, name='about'),
    path('contact/', views.contact, name='contact'),

    # AI Agent
    path('ai-agent/chat/',  aiagent.agent_chat,  name='agent_chat'),
    path('ai-agent/debug/', aiagent.agent_debug, name='agent_debug'),
]
