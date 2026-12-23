
from rest_framework.routers import DefaultRouter

from .views import TrilhaViewSet, CircuitoViewSet


router = DefaultRouter()

router.register(
    r"trilhas",
    TrilhaViewSet,
    basename="trilhas"
)

router.register(
    r"circuitos",
    CircuitoViewSet,
    basename="circuitos"
)

urlpatterns = router.urls
