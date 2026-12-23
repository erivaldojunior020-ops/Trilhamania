
from rest_framework import viewsets

from .models import Trilha, Circuito
from .serializers import TrilhaSerializer, CircuitoSerializer


class TrilhaViewSet(viewsets.ModelViewSet):

    queryset = Trilha.objects.all()

    serializer_class = TrilhaSerializer


class CircuitoViewSet(viewsets.ModelViewSet):

    queryset = Circuito.objects.all()

    serializer_class = CircuitoSerializer
