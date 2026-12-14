from datetime import date, timedelta

from rest_framework.test import APITestCase

from .models import Laboratorio, Reserva


class ReservaApiTests(APITestCase):
    def setUp(self):
        self.lab = Laboratorio.objects.create(
            nome="Lab Teste", bloco="A", capacidade=10
        )
        self.amanha = date.today() + timedelta(days=1)
        Reserva.objects.create(
            laboratorio=self.lab,
            responsavel="Ana",
            finalidade="Aula",
            data=self.amanha,
            hora_inicio="08:00",
            hora_fim="10:00",
        )

    def payload(self, inicio, fim, **extra):
        dados = {
            "laboratorio": self.lab.id,
            "responsavel": "Beto",
            "finalidade": "Monitoria",
            "data": self.amanha.isoformat(),
            "hora_inicio": inicio,
            "hora_fim": fim,
        }
        dados.update(extra)
        return dados

    def test_cria_reserva_sem_conflito(self):
        resposta = self.client.post(
            "/api/reservas/", self.payload("10:00", "11:00")
        )
        self.assertEqual(resposta.status_code, 201)

    def test_bloqueia_sobreposicao(self):
        resposta = self.client.post(
            "/api/reservas/", self.payload("09:30", "11:00")
        )
        self.assertEqual(resposta.status_code, 400)
        self.assertIn("non_field_errors", resposta.data)

    def test_bloqueia_fim_antes_do_inicio(self):
        resposta = self.client.post(
            "/api/reservas/", self.payload("11:00", "10:00")
        )
        self.assertEqual(resposta.status_code, 400)
        self.assertIn("hora_fim", resposta.data)

    def test_bloqueia_data_passada(self):
        ontem = (date.today() - timedelta(days=1)).isoformat()
        resposta = self.client.post(
            "/api/reservas/", self.payload("10:00", "11:00", data=ontem)
        )
        self.assertEqual(resposta.status_code, 400)
        self.assertIn("data", resposta.data)

    def test_edicao_nao_conflita_consigo_mesma(self):
        reserva = Reserva.objects.first()
        resposta = self.client.patch(
            f"/api/reservas/{reserva.id}/", {"hora_fim": "09:00"}
        )
        self.assertEqual(resposta.status_code, 200)

    def test_filtra_por_laboratorio(self):
        outro = Laboratorio.objects.create(nome="Outro", bloco="B", capacidade=5)
        resposta = self.client.get(f"/api/reservas/?laboratorio={outro.id}")
        self.assertEqual(len(resposta.data), 0)
        
    def test_bloqueia_inicio_antes_da_abertura(self):
        resposta = self.client.post("/api/reservas/", self.payload("07:00", "08:00"))
        self.assertEqual(resposta.status_code, 400)
        self.assertIn("hora_inicio", resposta.data)

    def test_bloqueia_fim_depois_do_fechamento(self):
        resposta = self.client.post("/api/reservas/", self.payload("22:00", "23:00"))
        self.assertEqual(resposta.status_code, 400)
        self.assertIn("hora_fim", resposta.data)

    def test_aceita_exatamente_os_limites(self):
        primeira = self.client.post("/api/reservas/", self.payload("07:30", "08:00"))
        ultima = self.client.post("/api/reservas/", self.payload("22:00", "22:30"))
        self.assertEqual(primeira.status_code, 201)
        self.assertEqual(ultima.status_code, 201)