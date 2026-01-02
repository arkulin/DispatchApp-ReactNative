import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ResultScreen({ route, navigation }) {
  const { score, total, category } = route.params;
  const percentage = Math.round((score / total) * 100);

  const getPerformanceMessage = () => {
    if (percentage >= 90) return { emoji: '🌟', message: 'Excellent!', color: '#4CAF50' };
    if (percentage >= 75) return { emoji: '👍', message: 'Great job!', color: '#8BC34A' };
    if (percentage >= 60) return { emoji: '👌', message: 'Good work!', color: '#FFC107' };
    if (percentage >= 50) return { emoji: '📚', message: 'Keep practicing!', color: '#FF9800' };
    return { emoji: '💪', message: 'Keep trying!', color: '#FF5722' };
  };

  const performance = getPerformanceMessage();

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.emoji}>{performance.emoji}</Text>
        <Text style={[styles.message, { color: performance.color }]}>
          {performance.message}
        </Text>
        
        <View style={styles.scoreCard}>
          <Text style={styles.scoreTitle}>Your Score</Text>
          <Text style={styles.scoreText}>
            {score} / {total}
          </Text>
          <Text style={styles.percentageText}>{percentage}%</Text>
        </View>

        <Text style={styles.categoryText}>Category: {category}</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => navigation.navigate('Home')}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, styles.secondaryButton]}
            onPress={() => {
              navigation.reset({
                index: 1,
                routes: [
                  { name: 'Home' },
                  { name: 'Quiz', params: { category } }
                ],
              });
            }}
          >
            <Text style={[styles.buttonText, styles.secondaryButtonText]}>
              Try Again
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emoji: {
    fontSize: 80,
    marginBottom: 20,
  },
  message: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  scoreCard: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    alignItems: 'center',
    marginBottom: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    width: '100%',
  },
  scoreTitle: {
    fontSize: 18,
    color: '#666',
    marginBottom: 10,
  },
  scoreText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#2196F3',
    marginBottom: 5,
  },
  percentageText: {
    fontSize: 24,
    color: '#666',
  },
  categoryText: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  primaryButton: {
    backgroundColor: '#2196F3',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 2,
    borderColor: '#2196F3',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButtonText: {
    color: '#2196F3',
  },
});
