from rest_framework import viewsets
from rest_framework.serializers import ModelSerializer
from .models import Item


class ItemSerializer(ModelSerializer):
	class Meta:
		model = Item
		fields = ['id', 'name', 'description', 'created_at', 'updated_at']


class ItemViewSet(viewsets.ModelViewSet):
	queryset = Item.objects.all().order_by('-created_at')
	serializer_class = ItemSerializer
