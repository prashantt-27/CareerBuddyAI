from django.http import JsonResponse
from django.contrib.auth.hashers import make_password, check_password
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from career.models import Register
from .models import ChatMessage, Feedback
from .serializers import ChatMessageSerializer, FeedbackSerializer

import requests

OLLAMA_URL = "http://127.0.0.1:11434/api/generate"


@api_view(['POST'])
def register_user(request):
    try:
        data = request.data
        username = data.get('username')
        email = data.get('email')
        password = data.get('password')

        if not username or not email or not password:
            return JsonResponse({'detail': 'All fields are required'}, status=400)

        if Register.objects.filter(username=username).exists():
            return JsonResponse({'detail': 'Username already exists'}, status=409)

        hashed_password = make_password(password)
        Register.objects.create(username=username, email=email, password=hashed_password)

        return JsonResponse({'message': 'Registration successful'}, status=201)

    except Exception as e:
        print(f"Error during registration: {str(e)}")
        return JsonResponse({'detail': 'An error occurred during registration'}, status=500)


@api_view(['POST'])
def login_user(request):
    try:
        username = request.data.get('username')
        password = request.data.get('password')

        if not username or not password:
            return Response({'detail': 'Username and password are required'}, status=400)

        user = Register.objects.filter(username=username).first()
        if not user:
            return Response({'detail': 'Invalid username or password'}, status=401)

        if not check_password(password, user.password):
            return Response({'detail': 'Invalid username or password'}, status=401)

        return Response({'message': 'Login successful', 'username': user.username}, status=200)

    except Exception as e:
        print(f"Error during login: {str(e)}")
        return Response({'detail': 'An error occurred during login'}, status=500)


@api_view(['POST'])
def feedback(request):
    name = request.data.get('name')
    email = request.data.get('email')
    rating = request.data.get('rating')
    message = request.data.get('message')

    Feedback.objects.create(
        name=name,
        email=email,
        rating=rating,
        feedback=message
    )

    return Response({"status": "success", "message": "Feedback received"})


@api_view(['POST'])
def chatbot_response(request):
    question = request.data.get('question', '').strip()

    if not question:
        return Response({'answer': 'Please ask a career-related question.'}, status=400)

    ChatMessage.objects.create(sender="user", message=question)

    prompt = f"""
You are a professional career guidance expert named Career Master AI.

Respond to the user's question in a helpful and friendly tone.
If the question is unrelated to career, reply: 
"I'm here to help with careers, jobs, and goals. Please ask career-related questions."

Question: {question}
Answer:
"""

    payload = {
        "model": "llama3.2:1b",
        "prompt": prompt,
        "stream": False,
    }

    try:
        res = requests.post(
            OLLAMA_URL,
            json=payload,
            headers={"Content-Type": "application/json"},
            timeout=60
        )
        res.raise_for_status()
        data = res.json()
        answer = data.get('response', '').strip() or "⚠️ No answer generated."

        ChatMessage.objects.create(sender="bot", message=answer)

        return Response({'answer': answer})

    except Exception:
        error_msg = 'AI server is not responding.'
        ChatMessage.objects.create(sender="bot", message=error_msg)
        return Response({'answer': error_msg}, status=502)
