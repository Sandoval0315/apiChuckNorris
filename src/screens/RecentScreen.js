// screens/RecentScreen.js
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

const RecentScreen = ({ navigation }) => {
  const {
    recentJokes,
    favorites,
    toggleFavorite,
    isFavorite,
    clearRecentJokes,
  } = useChuckNorrisAPI();

  // Handle toggle favorite
  const handleToggleFavorite = async (joke) => {
    await toggleFavorite(joke);
  };

  // Handle clear all recent jokes
  const handleClearAll = () => {
    Alert.alert(
      'Limpiar Historial',
      '¿Estás seguro que quieres eliminar todo el historial de chistes recientes?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar Todo',
          style: 'destructive',
          onPress: clearRecentJokes,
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
          <Text style={styles.headerIcon}>🕐</Text>
          <Text style={styles.headerTitle}>Recientes</Text>
          <Text style={styles.headerCount}>({recentJokes.length})</Text>
        </View>
        {recentJokes.length > 0 && (
          <TouchableOpacity style={styles.clearButton} onPress={handleClearAll}>
            <Text style={styles.clearButtonText}>Limpiar</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {recentJokes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>⏰</Text>
            <Text style={styles.emptyTitle}>Sin Historial</Text>
            <Text style={styles.emptyMessage}>
              No has visto chistes recientemente.{'\n'}
              ¡Ve al inicio y comienza a explorar!
            </Text>
            <TouchableOpacity 
              style={styles.goHomeButton}
              onPress={() => navigation && navigation.navigate('Home')}
            >
              <Text style={styles.goHomeButtonText}>Ir al Inicio</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.recentContainer}>
            <Text style={styles.sectionTitle}>
              Últimos chistes que has visto
            </Text>
            <Text style={styles.sectionSubtitle}>
              Los chistes más recientes aparecen primero
            </Text>
            {recentJokes.map((joke, index) => (
              <View key={index} style={styles.jokeCard}>
                <View style={styles.jokeHeader}>
                  <View style={styles.jokeNumberContainer}>
                    <Text style={styles.jokeNumber}>#{index + 1}</Text>
                    <Text style={styles.jokeTime}>Reciente</Text>
                  </View>
                  <TouchableOpacity
                    style={[
                      styles.favoriteButton,
                      isFavorite(joke) && styles.favoriteButtonActive
                    ]}
                    onPress={() => handleToggleFavorite(joke)}
                  >
                    <Text style={styles.favoriteIcon}>
                      {isFavorite(joke) ? '❤️' : '🤍'}
                    </Text>
                  </TouchableOpacity>
                </View>
                <Text style={styles.jokeText}>{joke}</Text>
                <View style={styles.jokeFooter}>
                  <Text style={styles.jokeStatus}>
                    {isFavorite(joke) ? 'En favoritos ❤️' : 'Toca el corazón para guardar en favoritos'}
                  </Text>
                </View>
              </View>
            ))}
            
            {/* Info Box */}
            <View style={styles.infoBox}>
              <Text style={styles.infoIcon}>💡</Text>
              <Text style={styles.infoText}>
                Se guardan automáticamente los últimos 10 chistes que has visto. 
                Los más antiguos se eliminan automáticamente.
              </Text>
            </View>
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

  // Recent Container
  recentContainer: {
    paddingVertical: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  sectionSubtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 25,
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
    borderLeftColor: '#6c757d',
  },
  jokeHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  jokeNumberContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  jokeNumber: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#6c757d',
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  jokeTime: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
  },
  favoriteButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#f8f9fa',
  },
  favoriteButtonActive: {
    backgroundColor: '#ffe6e6',
  },
  favoriteIcon: {
    fontSize: 20,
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
  jokeStatus: {
    fontSize: 12,
    color: '#999',
    fontStyle: 'italic',
    textAlign: 'center',
  },

  // Info Box Styles
  infoBox: {
    backgroundColor: '#e7f3ff',
    borderRadius: 12,
    padding: 20,
    marginTop: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#0056b3',
    lineHeight: 20,
  },
});

export default RecentScreen;