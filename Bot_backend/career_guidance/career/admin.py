from django.contrib import admin
from .models import ChatMessage,Register,Feedback

admin.site.register(ChatMessage)
admin.site.register(Register)
admin.site.register(Feedback)
