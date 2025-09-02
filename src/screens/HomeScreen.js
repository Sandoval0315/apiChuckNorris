// screens/HomeScreen.js
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
  SafeAreaView,
} from 'react-native';
import { useChuckNorrisAPI } from '../hooks/useChuckNorrisAPI';

const HomeScreen = ({ navigation }) => {
  const [currentJoke, setCurrentJoke] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  
  const {
    loading,
    categories,
    favorites,
    recentJokes,
    fetchRandomJoke,
    searchJokes,
    toggleFavorite,
    isFavorite,
  } = useChuckNorrisAPI();

  // Handle random joke fetch
  const handleRandomJoke = async (category = '') => {
    const joke = await fetchRandomJoke(category);
    if (joke) {
      setCurrentJoke(joke);
      if (category) setSelectedCategory(category);
    }
  };

  // Handle search
  const handleSearch = async () => {
    const joke = await searchJokes(searchTerm);
    if (joke) {
      setCurrentJoke(joke);
      setSearchTerm('');
    }
  };

  // Handle favorite toggle
  const handleToggleFavorite = async () => {
    if (currentJoke) {
      await toggleFavorite(currentJoke);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Chuck Norris Jokes</Text>
          <Text style={styles.headerSubtitle}>Los mejores chistes del maestro</Text>
        </View>

        {/* Welcome State / Current Joke Display */}
        {!currentJoke && !loading ? (
          <View style={styles.section}>
            <View style={styles.emptyStateContainer}>
              <Text style={styles.emptyStateIcon}>🥋</Text>
              <Text style={styles.emptyStateTitle}>¡Bienvenido!</Text>
              <Text style={styles.emptyStateText}>
                Descubre los chistes más épicos de Chuck Norris.{'\n'}
                Busca por palabra clave, obtén uno aleatorio o elige una categoría.
              </Text>
            </View>
          </View>
        ) : currentJoke ? (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionIcon}>💬</Text>
              <Text style={styles.sectionTitle}>Chiste Actual</Text>
            </View>
            <View style={styles.jokeContainer}>
              <Text style={styles.jokeText}>{currentJoke}</Text>
              <TouchableOpacity
                style={[
                  styles.favoriteButton,
                  isFavorite(currentJoke) && styles.favoriteButtonActive
                ]}
                onPress={handleToggleFavorite}
              >
                <Text style={[
                  styles.favoriteButtonText,
                  isFavorite(currentJoke) && styles.favoriteButtonTextActive
                ]}>
                  {isFavorite(currentJoke) ? '❤️ Favorito' : '🤍 Agregar a Favoritos'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}

        {/* Random Joke Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🎲</Text>
            <Text style={styles.sectionTitle}>Chiste Aleatorio</Text>
          </View>
          <TouchableOpacity 
            style={[styles.randomButton, loading && styles.buttonDisabled]} 
            onPress={() => handleRandomJoke()}
            disabled={loading}
          >
            <Text style={styles.randomButtonText}>
              {loading ? 'Cargando...' : 'Obtener Chiste Aleatorio'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>🔍</Text>
            <Text style={styles.sectionTitle}>Buscar Chiste</Text>
          </View>
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Buscar por palabra clave..."
              value={searchTerm}
              onChangeText={setSearchTerm}
              onSubmitEditing={handleSearch}
              returnKeyType="search"
            />
            <TouchableOpacity 
              style={[styles.searchButton, loading && styles.buttonDisabled]} 
              onPress={handleSearch}
              disabled={loading}
            >
              <Text style={styles.searchButtonText}>Buscar</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionIcon}>📂</Text>
            <Text style={styles.sectionTitle}>Categorías</Text>
          </View>
          <View style={styles.categoriesContainer}>
            {categories.map((category, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.categoryButton,
                  selectedCategory === category && styles.selectedCategory,
                  loading && styles.buttonDisabled,
                ]}
                onPress={() => handleRandomJoke(category)}
                disabled={loading}
              >
                <Text style={[
                  styles.categoryText,
                  selectedCategory === category && styles.selectedCategoryText
                ]}>
                  {category}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Navigation Buttons */}
        <View style={styles.navigationContainer}>
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => navigation && navigation.navigate('Favorites')}
          >
            <Text style={styles.navButtonIcon}>❤️</Text>
            <Text style={styles.navButtonText}>Favoritos</Text>
            <Text style={styles.navButtonCount}>({favorites.length})</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.navButton}
            onPress={() => navigation && navigation.navigate('Recent')}
          >
            <Text style={styles.navButtonIcon}>🕐</Text>
            <Text style={styles.navButtonText}>Recientes</Text>
            <Text style={styles.navButtonCount}>({recentJokes.length})</Text>
          </TouchableOpacity>
        </View>

        {/* Loading Indicator */}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007bff" />
            <Text style={styles.loadingText}>Cargando chiste épico...</Text>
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
    paddingVertical: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: -20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 5,
    fontStyle: 'italic',
  },

  // Section Styles
  section: {
    marginBottom: 25,
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  // Search Styles
  searchContainer: {
    flexDirection: 'row',
    gap: 12,
  },
  searchInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    color: '#333',
  },
  searchButton: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    justifyContent: 'center',
  },
  searchButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },

  // Random Button Styles
  randomButton: {
    backgroundColor: '#28a745',
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  randomButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  // Categories Styles
  categoriesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryButton: {
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  selectedCategory: {
    backgroundColor: '#007bff',
    borderColor: '#007bff',
  },
  categoryText: {
    color: '#333',
    fontSize: 14,
    fontWeight: '600',
    textTransform: 'capitalize',
  },
  selectedCategoryText: {
    color: '#fff',
  },

  // Joke Display Styles
  jokeContainer: {
    backgroundColor: '#f8f9fa',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007bff',
  },
  jokeText: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    fontStyle: 'italic',
    marginBottom: 20,
    textAlign: 'left',
  },

  // Favorite Button Styles
  favoriteButton: {
    backgroundColor: '#fff',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  favoriteButtonActive: {
    backgroundColor: '#ff6b6b',
    borderColor: '#ff6b6b',
  },
  favoriteButtonText: {
    color: '#666',
    fontWeight: '600',
    fontSize: 14,
  },
  favoriteButtonTextActive: {
    color: '#fff',
  },

  // Navigation Styles
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginBottom: 30,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    paddingVertical: 18,
    paddingHorizontal: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  navButtonIcon: {
    fontSize: 24,
    marginBottom: 5,
  },
  navButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  navButtonCount: {
    color: '#ccc',
    fontSize: 12,
    marginTop: 2,
  },

  // Loading Styles
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: 30,
  },
  loadingText: {
    marginTop: 15,
    color: '#666',
    fontSize: 16,
    fontStyle: 'italic',
  },

  // Empty State Styles
  emptyStateContainer: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  emptyStateIcon: {
    fontSize: 60,
    marginBottom: 20,
  },
  emptyStateTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
    textAlign: 'center',
  },
  emptyStateText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    fontStyle: 'italic',
    lineHeight: 24,
  },

  // Disabled State
  buttonDisabled: {
    opacity: 0.6,
  },
});

export default HomeScreen;