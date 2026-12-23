
from django.contrib import admin
from .models import Trilha, Circuito


@admin.register(Trilha)
class TrilhaAdmin(admin.ModelAdmin):

    list_display = (
        "nome",
        "cidade",
        "data",
        "telefone_organizador",
    )

    list_filter = (
        "cidade",
        "data",
    )

    search_fields = (
        "nome",
        "cidade",
        "telefone_organizador",
    )

    ordering = (
        "data",
    )


@admin.register(Circuito)
class CircuitoAdmin(admin.ModelAdmin):

    list_display = (
        "titulo",
        "descricao",
    )

    search_fields = (
        "titulo",
        "descricao",
    )

    ordering = (
        "titulo",
    )
