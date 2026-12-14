from rest_framework.routers import DefaultRouter
from .views import LaboratorioViewSet, ReservaViewSet

router = DefaultRouter()
router.register("laboratorios", LaboratorioViewSet)
router.register("reservas", ReservaViewSet, basename="reserva")
urlpatterns = router.urls