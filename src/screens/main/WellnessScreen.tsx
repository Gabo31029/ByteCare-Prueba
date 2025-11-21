import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Colors } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { EmotionalCheckIn } from '../../types';
import { format, parseISO } from 'date-fns';

const WellnessScreen = () => {
  const [mood, setMood] = useState<number | null>(null);
  const [selectedEmotions, setSelectedEmotions] = useState<string[]>([]);
  const [checkIns, setCheckIns] = useState<EmotionalCheckIn[]>([]);

  const emotions = [
    { id: 'happy', label: 'Feliz', icon: '😊', color: Colors.success },
    { id: 'calm', label: 'Tranquilo', icon: '😌', color: Colors.info },
    { id: 'anxious', label: 'Ansioso', icon: '😰', color: Colors.warning },
    { id: 'sad', label: 'Triste', icon: '😢', color: Colors.accent },
    { id: 'angry', label: 'Enojado', icon: '😠', color: Colors.error },
    { id: 'tired', label: 'Cansado', icon: '😴', color: Colors.textLight },
  ];

  const handleMoodSelect = (value: number) => {
    setMood(value);
  };

  const handleEmotionToggle = (emotionId: string) => {
    setSelectedEmotions((prev) =>
      prev.includes(emotionId)
        ? prev.filter((id) => id !== emotionId)
        : [...prev, emotionId]
    );
  };

  const handleSubmit = () => {
    if (mood === null) {
      Alert.alert('Error', 'Por favor selecciona cómo te sientes');
      return;
    }

    const newCheckIn: EmotionalCheckIn = {
      id: Date.now().toString(),
      userId: '1',
      mood: mood,
      emotions: selectedEmotions,
      timestamp: new Date(),
    };

    setCheckIns((prev) => [newCheckIn, ...prev]);
    setMood(null);
    setSelectedEmotions([]);

    // Determinar recomendación según el estado emocional
    let recommendation = '';
    if (mood <= 3) {
      recommendation =
        'Notamos que estás pasando por un momento difícil. ¿Te gustaría hablar con un psicólogo de Rimac?';
    } else if (mood <= 5) {
      recommendation =
        'Te recomendamos hacer algunos ejercicios de respiración para mejorar tu bienestar.';
    } else {
      recommendation = '¡Excelente! Sigue cuidando tu bienestar emocional.';
    }

    Alert.alert('Check-in Registrado', recommendation, [
      { text: 'OK' },
      ...(mood <= 3
        ? [
            {
              text: 'Hablar con Psicólogo',
              onPress: () => {
                // Navegar a beneficios o telepsicología
              },
            },
          ]
        : []),
    ]);
  };

  const getMoodColor = (value: number) => {
    if (value <= 3) return Colors.error;
    if (value <= 5) return Colors.warning;
    if (value <= 7) return Colors.info;
    return Colors.success;
  };

  const getMoodLabel = (value: number) => {
    if (value <= 3) return 'Muy Mal';
    if (value <= 5) return 'Regular';
    if (value <= 7) return 'Bien';
    return 'Excelente';
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Bienestar Emocional</Text>
        <Text style={styles.subtitle}>¿Cómo te sientes hoy?</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Check-in Emocional</Text>
        <Text style={styles.sectionDescription}>
          Selecciona un número del 1 al 10 para indicar cómo te sientes
        </Text>

        <View style={styles.moodContainer}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((value) => (
            <TouchableOpacity
              key={value}
              style={[
                styles.moodButton,
                mood === value && {
                  backgroundColor: getMoodColor(value),
                  transform: [{ scale: 1.2 }],
                },
              ]}
              onPress={() => handleMoodSelect(value)}
            >
              <Text
                style={[
                  styles.moodButtonText,
                  mood === value && styles.moodButtonTextActive,
                ]}
              >
                {value}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {mood !== null && (
          <View style={styles.moodIndicator}>
            <Text style={[styles.moodLabel, { color: getMoodColor(mood) }]}>
              {getMoodLabel(mood)}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Emociones (Opcional)</Text>
        <Text style={styles.sectionDescription}>
          Selecciona las emociones que mejor describen cómo te sientes
        </Text>

        <View style={styles.emotionsGrid}>
          {emotions.map((emotion) => (
            <TouchableOpacity
              key={emotion.id}
              style={[
                styles.emotionButton,
                selectedEmotions.includes(emotion.id) && {
                  backgroundColor: emotion.color + '20',
                  borderColor: emotion.color,
                },
              ]}
              onPress={() => handleEmotionToggle(emotion.id)}
            >
              <Text style={styles.emotionIcon}>{emotion.icon}</Text>
              <Text
                style={[
                  styles.emotionLabel,
                  selectedEmotions.includes(emotion.id) && {
                    color: emotion.color,
                    fontWeight: '600',
                  },
                ]}
              >
                {emotion.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitButtonText}>Registrar Check-in</Text>
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recursos de Bienestar</Text>

        <TouchableOpacity style={styles.resourceCard}>
          <Ionicons name="chatbubble-ellipses" size={32} color={Colors.primary} />
          <View style={styles.resourceContent}>
            <Text style={styles.resourceTitle}>Chatbot Emocional</Text>
            <Text style={styles.resourceDescription}>
              Habla con nuestro chatbot para primeros auxilios psicológicos
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.resourceCard}>
          <Ionicons name="people" size={32} color={Colors.secondary} />
          <View style={styles.resourceContent}>
            <Text style={styles.resourceTitle}>Telepsicología Rimac</Text>
            <Text style={styles.resourceDescription}>
              Agenda una consulta con un psicólogo profesional
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.resourceCard}>
          <Ionicons name="leaf" size={32} color={Colors.success} />
          <View style={styles.resourceContent}>
            <Text style={styles.resourceTitle}>Ejercicios de Respiración</Text>
            <Text style={styles.resourceDescription}>
              Técnicas guiadas para manejar ansiedad y estrés
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>
      </View>

      {checkIns.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Historial de Check-ins</Text>
          {checkIns.slice(0, 7).map((checkIn) => (
            <View key={checkIn.id} style={styles.checkInItem}>
              <View style={styles.checkInLeft}>
                <View
                  style={[
                    styles.checkInMood,
                    { backgroundColor: getMoodColor(checkIn.mood) + '20' },
                  ]}
                >
                  <Text style={[styles.checkInMoodText, { color: getMoodColor(checkIn.mood) }]}>
                    {checkIn.mood}
                  </Text>
                </View>
                <View>
                  <Text style={styles.checkInDate}>
                    {format(
                      checkIn.timestamp instanceof Date
                        ? checkIn.timestamp
                        : new Date(checkIn.timestamp),
                      'dd/MM/yyyy'
                    )}
                  </Text>
                  <Text style={styles.checkInTime}>
                    {format(
                      checkIn.timestamp instanceof Date
                        ? checkIn.timestamp
                        : new Date(checkIn.timestamp),
                      'HH:mm'
                    )}
                  </Text>
                </View>
              </View>
              {checkIn.emotions.length > 0 && (
                <View style={styles.checkInEmotions}>
                  {checkIn.emotions.map((emotionId) => {
                    const emotion = emotions.find((e) => e.id === emotionId);
                    return emotion ? (
                      <Text key={emotionId} style={styles.checkInEmotionIcon}>
                        {emotion.icon}
                      </Text>
                    ) : null;
                  })}
                </View>
              )}
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.white,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  section: {
    backgroundColor: Colors.white,
    margin: 20,
    marginTop: 10,
    padding: 20,
    borderRadius: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 20,
    lineHeight: 20,
  },
  moodContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  moodButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.gray[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  moodButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  moodButtonTextActive: {
    color: Colors.white,
  },
  moodIndicator: {
    alignItems: 'center',
    paddingTop: 10,
  },
  moodLabel: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  emotionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emotionButton: {
    width: '48%',
    backgroundColor: Colors.gray[100],
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emotionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  emotionLabel: {
    fontSize: 14,
    color: Colors.text,
  },
  submitButton: {
    backgroundColor: Colors.primary,
    margin: 20,
    marginTop: 0,
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  resourceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[50],
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
  },
  resourceContent: {
    flex: 1,
    marginLeft: 15,
  },
  resourceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  resourceDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 18,
  },
  checkInItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  checkInLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkInMood: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  checkInMoodText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  checkInDate: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  checkInTime: {
    fontSize: 12,
    color: Colors.textLight,
  },
  checkInEmotions: {
    flexDirection: 'row',
  },
  checkInEmotionIcon: {
    fontSize: 20,
    marginLeft: 5,
  },
});

export default WellnessScreen;

