
from rest_framework import serializers
from .models import Trilha, Circuito


class TrilhaSerializer(serializers.ModelSerializer):

    class Meta:
        model = Trilha
        fields = "__all__"


class CircuitoSerializer(serializers.ModelSerializer):

    class Meta:
        model = Circuito
        fields = "__all__"
