// screens/FavoritesScreen.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useChuckNorrisAPI } from '../hooks/useChuckNorrisAPI';

const FavoritesScreen = ({ navigation }) => {
  const {
    favorites,
    toggleFavorite,
    clearFavorites,
  } = useChuckNorrisAPI();

  // Handle remove favorite with confirmation
  const handleRemoveFavorite = (joke) => {
    Alert.alert(
      'Eliminar Favorito',
      '¿Estás seguro que quieres eliminar este chiste de favoritos?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => toggleFavorite(joke),
        },
      ]
    );
  };

  // Handle clear all favorites
  const handleClearAll = () => {
    Alert.alert(
      'Limpiar Favoritos',
      '¿Estás seguro que quieres eliminar todos los favoritos?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar Todo',
          style: 'destructive',
          onPress: clearFavorites,
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation && navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Volver</Text>
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerIcon}>❤️</Text>
          <Text style={styles.headerTitle}>Favoritos</Text>
          <Text style={styles.headerCount}>({favorites.length})</Text>
        </View>
        {favorites.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Text style={styles.clearButtonText}>Limpiar</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {favorites.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>💔</Text>
            <Text style={styles.emptyTitle}>Sin Favoritos</Text>
            <Text style={styles.emptyMessage}>
              No tienes chistes favoritos aún.{'\n'}
              ¡Ve al inicio y guarda algunos chistes épicos!
            </Text>
            <TouchableOpacity 
              style={styles.goHomeButton}
              onPress={() => navigation && navigation.navigate('Home')}
            >
              <Text style={styles.goHomeButtonText}>Ir al Inicio</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.favoritesContainer}>
            <Text style={styles.sectionTitle}>
              Tus chistes favoritos de Chuck Norris
            </Text>
            {favorites.map((joke, index) => (
              <View key={index} style={styles.jokeCard}>
                <View style={styles.jokeHeader}>
                  <Text style={styles.jokeNumber}>#{index + 1}</Text>
                  <TouchableOpacity
                    style={styles.removeButton}
                    onPress={() => handleRemoveFavorite(joke)}
                  >
                    <Text style={styles.removeButtonText}>🗑️</Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.jokeText}>{joke}</Text>
                <View style={styles.jokeFooter}>
                  <Text style={styles.jokeDate}>
                    Guardado en favoritos
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButton: {
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007bff',
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerIcon: {
    fontSize: 24,
    marginRight: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 5,
  },
  headerCount: {
    fontSize: 16,
    color: '#666',
    fontWeight: '500',
  },
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: '#dc3545',
    borderRadius: 6,
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },

  // Empty State Styles
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  emptyMessage: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  goHomeButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
  },
  goHomeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // Favorites Container
  favoritesContainer: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },

  // Joke Card Styles
  jokeCard: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderLeftWidth: 4,
    borderLeftColor: '#ff6b6b',
  },
  jokeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  jokeNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff6b6b',
    backgroundColor: '#fff0f0',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  removeButton: {
    padding: 5,
  },
  removeButtonText: {
    fontSize: 18,
  },
  jokeText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    fontStyle: 'italic',
    marginBottom: 12,
  },
  jokeFooter: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 10,
    alignItems: 'center',
  },
  jokeDate: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default FavoritesScreen;