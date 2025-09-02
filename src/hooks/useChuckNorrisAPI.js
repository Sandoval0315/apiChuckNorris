// hooks/useChuckNorrisAPI.js
import { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const useChuckNorrisAPI = () => {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [recentJokes, setRecentJokes] = useState([]);

  // Load stored data on hook initialization
  useEffect(() => {
    loadStoredData();
    fetchCategories();
  }, []);

  // Load favorites and recent jokes from AsyncStorage
  const loadStoredData = async () => {
    try {
      const storedFavorites = await AsyncStorage.getItem('favorites');
      const storedRecent = await AsyncStorage.getItem('recentJokes');
      
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      }
      if (storedRecent) {
        setRecentJokes(JSON.parse(storedRecent));
      }
    } catch (error) {
      console.error('Error loading stored data:', error);
    }
  };

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await fetch('https://api.chucknorris.io/jokes/categories');
      const data = await response.json();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
      Alert.alert('Error', 'No se pudieron cargar las categorías');
    }
  };

  // Fetch random joke (with optional category)
  const fetchRandomJoke = async (category = '') => {
    setLoading(true);
    try {
      const url = category 
        ? `https://api.chucknorris.io/jokes/random?category=${category}`
        : 'https://api.chucknorris.io/jokes/random';
      
      const response = await fetch(url);
      const data = await response.json();
      
      // Add to recent jokes
      await addToRecent(data.value);
      
      return data.value;
    } catch (error) {
      console.error('Error fetching joke:', error);
      Alert.alert('Error', 'No se pudo obtener el chiste');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Search jokes by term
  const searchJokes = async (searchTerm) => {
    if (!searchTerm.trim()) {
      Alert.alert('Error', 'Ingresa un término de búsqueda');
      return null;
    }
    
    setLoading(true);
    try {
      const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${searchTerm}`);
      const data = await response.json();
      
      if (data.result && data.result.length > 0) {
        const randomJoke = data.result[Math.floor(Math.random() * data.result.length)];
        
        // Add to recent jokes
        await addToRecent(randomJoke.value);
        
        return randomJoke.value;
      } else {
        Alert.alert('Sin resultados', 'No se encontraron chistes con ese término');
        return null;
      }
    } catch (error) {
      console.error('Error searching jokes:', error);
      Alert.alert('Error', 'Error en la búsqueda');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Add joke to recent jokes
  const addToRecent = async (jokeText) => {
    try {
      const newRecentJokes = [jokeText, ...recentJokes.filter(joke => joke !== jokeText).slice(0, 9)];
      setRecentJokes(newRecentJokes);
      await AsyncStorage.setItem('recentJokes', JSON.stringify(newRecentJokes));
    } catch (error) {
      console.error('Error adding to recent:', error);
    }
  };

  // Toggle favorite status
  const toggleFavorite = async (jokeText) => {
    try {
      const isFavorite = favorites.includes(jokeText);
      let newFavorites;
      
      if (isFavorite) {
        newFavorites = favorites.filter(fav => fav !== jokeText);
      } else {
        newFavorites = [jokeText, ...favorites];
      }
      
      setFavorites(newFavorites);
      await AsyncStorage.setItem('favorites', JSON.stringify(newFavorites));
      
      return !isFavorite; // Return new favorite status
    } catch (error) {
      console.error('Error toggling favorite:', error);
      Alert.alert('Error', 'No se pudo actualizar favoritos');
      return null;
    }
  };

  // Check if joke is favorite
  const isFavorite = (jokeText) => {
    return favorites.includes(jokeText);
  };

  // Clear all recent jokes
  const clearRecentJokes = async () => {
    try {
      setRecentJokes([]);
      await AsyncStorage.removeItem('recentJokes');
    } catch (error) {
      console.error('Error clearing recent jokes:', error);
    }
  };

  // Clear all favorites
  const clearFavorites = async () => {
    try {
      setFavorites([]);
      await AsyncStorage.removeItem('favorites');
    } catch (error) {
      console.error('Error clearing favorites:', error);
    }
  };

  return {
    // State
    loading,
    categories,
    favorites,
    recentJokes,
    
    // Functions
    fetchRandomJoke,
    searchJokes,
    toggleFavorite,
    isFavorite,
    clearRecentJokes,
    clearFavorites,
    addToRecent,
  };
};