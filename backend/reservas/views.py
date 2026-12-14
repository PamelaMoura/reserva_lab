from django.shortcuts import render

from rest_framework import viewsets
from .models import Laboratorio, Reserva
from .serializers import LaboratorioSerializer, ReservaSerializer


class LaboratorioViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Laboratorio.objects.all()
    serializer_class = LaboratorioSerializer


class ReservaViewSet(viewsets.ModelViewSet):
    serializer_class = ReservaSerializer

    def get_queryset(self):
        queryset = Reserva.objects.select_related("laboratorio")

        # Filtros opcionais: /api/reservas/?laboratorio=1&data=2026-12-10
        laboratorio = self.request.query_params.get("laboratorio")
        data = self.request.query_params.get("data")

        if laboratorio:
            queryset = queryset.filter(laboratorio_id=laboratorio)
        if data:
            queryset = queryset.filter(data=data)

        return queryset
