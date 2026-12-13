from django.db import models


class Laboratorio(models.Model):
    nome = models.CharField(max_length=100, unique=True)
    bloco = models.CharField(max_length=20)
    capacidade = models.PositiveIntegerField()

    class Meta:
        ordering = ["nome"]
        verbose_name = "laboratório"
        verbose_name_plural = "laboratórios"

    def __str__(self):
        return f"{self.nome} (Bloco {self.bloco})"


class Reserva(models.Model):
    laboratorio = models.ForeignKey(
        Laboratorio, on_delete=models.PROTECT, related_name="reservas"
    )
    responsavel = models.CharField(max_length=100)
    finalidade = models.CharField(max_length=200)
    data = models.DateField()
    hora_inicio = models.TimeField()
    hora_fim = models.TimeField()
    criado_em = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["data", "hora_inicio"]

    def __str__(self):
        return f"{self.laboratorio.nome} - {self.data} {self.hora_inicio}-{self.hora_fim}"