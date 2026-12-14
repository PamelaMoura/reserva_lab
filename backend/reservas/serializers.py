from datetime import date, time
from rest_framework import serializers
from .models import Laboratorio, Reserva

ABERTURA = time(7, 30)
FECHAMENTO = time(22, 30)

class LaboratorioSerializer(serializers.ModelSerializer):
    class Meta:
        model = Laboratorio
        fields = ["id", "nome", "bloco", "capacidade"]


class ReservaSerializer(serializers.ModelSerializer):
    laboratorio_nome = serializers.CharField(
        source="laboratorio.nome", read_only=True
    )

    class Meta:
        model = Reserva
        fields = [
            "id",
            "laboratorio",
            "laboratorio_nome",
            "responsavel",
            "finalidade",
            "data",
            "hora_inicio",
            "hora_fim",
        ]

    def validate_data(self, valor):
        if valor < date.today():
            raise serializers.ValidationError(
                "Não é possível reservar em uma data passada."
            )
        return valor

    def validate(self, dados):
        instancia = self.instance
        laboratorio = dados.get(
            "laboratorio", getattr(instancia, "laboratorio", None)
        )
        data = dados.get("data", getattr(instancia, "data", None))
        inicio = dados.get("hora_inicio", getattr(instancia, "hora_inicio", None))
        fim = dados.get("hora_fim", getattr(instancia, "hora_fim", None))

        if inicio >= fim:
            raise serializers.ValidationError(
                {"hora_fim": "A hora de fim deve ser posterior à hora de início."}
            )

        if inicio < ABERTURA:
            raise serializers.ValidationError(
                {"hora_inicio": "Os laboratórios abrem às 07:30."}
            )
        if fim > FECHAMENTO:
            raise serializers.ValidationError(
                {"hora_fim": "Os laboratórios fecham às 22:30."}
            )

        conflitos = Reserva.objects.filter(
            laboratorio=laboratorio,
            data=data,
            hora_inicio__lt=fim,
            hora_fim__gt=inicio,
        )
        if instancia is not None:
            conflitos = conflitos.exclude(pk=instancia.pk)

        conflito = conflitos.first()
        if conflito:
            raise serializers.ValidationError(
                f"Conflito de horário: o laboratório já está reservado das "
                f"{conflito.hora_inicio:%H:%M} às {conflito.hora_fim:%H:%M} "
                f"para {conflito.responsavel}."
            )

        return dados
    
    def test_bloqueia_reserva_que_engloba_outra(self):
        resposta = self.client.post("/api/reservas/", self.payload("07:00", "11:00"))
        self.assertEqual(resposta.status_code, 400)
        self.assertIn("non_field_errors", resposta.data)

    def test_aceita_mesmo_horario_em_outro_laboratorio(self):
        outro = Laboratorio.objects.create(nome="Outro Lab", bloco="B", capacidade=5)
        resposta = self.client.post("/api/reservas/",self.payload("08:00", "10:00", laboratorio=outro.id),)
        self.assertEqual(resposta.status_code, 201)