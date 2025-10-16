from django.urls import path
from .views import chatbot_response,register_user,login_user,feedback
from . import views

urlpatterns = [
    path('chat/', chatbot_response),
    path('register/', register_user, name="register"),
    path('login/', login_user, name="login"),  
    path('feedback/', views.feedback, name='submit_feedback'),
    
]
