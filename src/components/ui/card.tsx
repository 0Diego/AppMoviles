import React from 'react';
import { View, Text, Image, StyleSheet, Pressable } from 'react-native';

interface CardProps {
  title: string;
  description: string;
  image: string;
  onPress: () => void;
}

export default function Card({ title, description, image, onPress }: CardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Imagen a la izquierda mantenida en su tamaño sin recortes */}
      {image ? (
        <Image
          source={{ uri: image }}
          style={styles.image}
          resizeMode="contain"
        />
      ) : (
        <View style={styles.image} />
      )}
      
      {/* Contenedor del texto */}
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {title}
        </Text>
        <Text style={styles.description} numberOfLines={3}>
          {description}
        </Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    alignItems: 'center',
    // Sombra
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  content: {
    flex: 1, // Crucial para que tome el espacio disponible al lado de la imagen
    flexShrink: 1, // Evita que se desborde fuera de la card
    marginLeft: 12,
    justifyContent: 'center',
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 4,
  },
  description: {
    fontSize: 13,
    color: '#6b7280',
    lineHeight: 18,
  },
});