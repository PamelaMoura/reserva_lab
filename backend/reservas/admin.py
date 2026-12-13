from django.contrib import admin

from django.contrib import admin
from .models import Laboratorio, Reserva
@admin.register(Laboratorio)

class LaboratorioAdmin(admin.ModelAdmin):
    list_display = ["nome", "bloco", "capacidade"]
    
@admin.register(Reserva)
class ReservaAdmin(admin.ModelAdmin):
    list_display = ["laboratorio", "data", "hora_inicio", "hora_fim", "responsavel"]
    list_filter = ["laboratorio", "data"]