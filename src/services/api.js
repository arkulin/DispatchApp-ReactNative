import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_BASE_URL = 'http://drazengros.pythonanywhere.com/api/v1';
const CACHE_KEY = 'questions_cache';
const CACHE_TIMESTAMP_KEY = 'cache_timestamp';
const CACHE_DURATION = 3600000; // 1 hour in milliseconds

class ApiService {
  async getCategories() {
    try {
      const response = await axios.get(`${API_BASE_URL}/categories`, {
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      console.log('Failed to fetch categories from API:', error.message);
      return null;
    }
  }

  async getQuestionsByCategory(categoryId) {
    try {
      const response = await axios.get(
        `${API_BASE_URL}/questions/by-category/${categoryId}`,
        { timeout: 5000 }
      );
      return response.data;
    } catch (error) {
      console.log('Failed to fetch questions from API:', error.message);
      return null;
    }
  }

  async syncQuestions() {
    try {
      // Fetch all categories
      const categories = await this.getCategories();
      if (!categories) {
        return { success: false, error: 'Failed to fetch categories' };
      }

      // Fetch questions for each category
      const allQuestions = {};
      for (const category of categories) {
        const questions = await this.getQuestionsByCategory(category.id);
        if (questions) {
          allQuestions[category.name] = questions;
        }
      }

      // Save to cache
      await AsyncStorage.setItem(CACHE_KEY, JSON.stringify(allQuestions));
      await AsyncStorage.setItem(CACHE_TIMESTAMP_KEY, Date.now().toString());

      return { success: true, timestamp: Date.now() };
    } catch (error) {
      console.log('Sync failed:', error.message);
      return { success: false, error: error.message };
    }
  }

  async getCachedQuestions() {
    try {
      const cached = await AsyncStorage.getItem(CACHE_KEY);
      if (cached) {
        return JSON.parse(cached);
      }
      // Return local fallback data
      return this.getLocalQuestions();
    } catch (error) {
      console.log('Failed to get cached questions:', error.message);
      return this.getLocalQuestions();
    }
  }

  async getLastSyncTime() {
    try {
      const timestamp = await AsyncStorage.getItem(CACHE_TIMESTAMP_KEY);
      return timestamp ? parseInt(timestamp) : null;
    } catch (error) {
      return null;
    }
  }

  async isCacheValid() {
    const lastSync = await this.getLastSyncTime();
    if (!lastSync) return false;
    return (Date.now() - lastSync) < CACHE_DURATION;
  }

  getLocalQuestions() {
    // Fallback local questions
    return {
      "General Aviation": [
        {
          "id": 1,
          "question": "What is the minimum visibility required for VFR flight?",
          "options": ["1 mile", "3 miles", "5 miles", "10 miles"],
          "correct_answer": "3 miles",
          "explanation": "VFR requires at least 3 statute miles visibility in most airspace."
        },
        {
          "id": 2,
          "question": "What does METAR stand for?",
          "options": [
            "Meteorological Aerodrome Report",
            "Meteorological Terminal Aviation Routine",
            "Meteorological Aviation Report",
            "Meteorological Terminal Air Report"
          ],
          "correct_answer": "Meteorological Aerodrome Report",
          "explanation": "METAR is a format for reporting weather information at airports."
        }
      ]
    };
  }
}

export default new ApiService();
