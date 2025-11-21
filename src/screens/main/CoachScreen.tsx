import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Colors } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { CoachInteraction } from '../../types';
import { format, parseISO } from 'date-fns';

const CoachScreen = () => {
  const [message, setMessage] = useState('');
  const [interactions, setInteractions] = useState<CoachInteraction[]>([
    {
      id: '1',
      userId: '1',
      message: '',
      response:
        '¡Hola! Soy Rimac Coach, tu acompañante digital. ¿En qué puedo ayudarte hoy? Puedo ayudarte con información sobre tu condición, recordatorios, o simplemente conversar contigo. 💙',
      type: 'chat',
      timestamp: new Date(),
    },
  ]);
  const scrollViewRef = useRef<ScrollView>(null);

  const coachResponses = [
    'Entiendo cómo te sientes. Es normal tener días difíciles. ¿Te gustaría que hablemos sobre técnicas para manejar esto?',
    '¡Excelente pregunta! Te explico: cuando comes, tu cuerpo convierte los alimentos en glucosa. Por eso es importante medir tu glucosa después de las comidas.',
    'Recuerda que cada pequeño paso cuenta. Estás haciendo un gran trabajo cuidando de tu salud. 💪',
    'Si sientes que algo no está bien, es importante que consultes con tu médico. ¿Te gustaría que te ayude a agendar una consulta?',
    'La adherencia a tu medicación es clave para mantener tu condición bajo control. ¿Necesitas ayuda para recordar tus medicamentos?',
  ];

  const handleSend = () => {
    if (!message.trim()) return;

    const userMessage: CoachInteraction = {
      id: Date.now().toString(),
      userId: '1',
      message: message,
      response: '',
      type: 'chat',
      timestamp: new Date(),
    };

    // Simular respuesta del coach
    setTimeout(() => {
      const randomResponse =
        coachResponses[Math.floor(Math.random() * coachResponses.length)];
      const coachResponse: CoachInteraction = {
        id: (Date.now() + 1).toString(),
        userId: '1',
        message: '',
        response: randomResponse,
        type: 'chat',
        timestamp: new Date(),
      };

      setInteractions((prev) => [...prev, userMessage, coachResponse]);
      setMessage('');
    }, 1000);

    setInteractions((prev) => [...prev, userMessage]);
    setMessage('');
  };

  useEffect(() => {
    scrollViewRef.current?.scrollToEnd({ animated: true });
  }, [interactions]);

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={90}
    >
      <View style={styles.header}>
        <View style={styles.coachHeader}>
          <View style={styles.coachAvatar}>
            <Ionicons name="chatbubbles" size={32} color={Colors.white} />
          </View>
          <View>
            <Text style={styles.coachName}>Rimac Coach</Text>
            <Text style={styles.coachStatus}>En línea</Text>
          </View>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.messagesContainer}
        contentContainerStyle={styles.messagesContent}
      >
        {interactions.map((interaction) => (
          <View key={interaction.id}>
            {interaction.message ? (
              <View style={styles.userMessage}>
                <Text style={styles.userMessageText}>{interaction.message}</Text>
                <Text style={styles.messageTime}>
                  {format(
                    interaction.timestamp instanceof Date
                      ? interaction.timestamp
                      : new Date(interaction.timestamp),
                    'HH:mm'
                  )}
                </Text>
              </View>
            ) : (
              <View style={styles.coachMessage}>
                <View style={styles.coachMessageBubble}>
                  <Text style={styles.coachMessageText}>{interaction.response}</Text>
                </View>
                <Text style={styles.messageTime}>
                  {format(
                    interaction.timestamp instanceof Date
                      ? interaction.timestamp
                      : new Date(interaction.timestamp),
                    'HH:mm'
                  )}
                </Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      <View style={styles.quickActions}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="medical" size={20} color={Colors.primary} />
            <Text style={styles.quickActionText}>Medicación</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="pulse" size={20} color={Colors.primary} />
            <Text style={styles.quickActionText}>Mediciones</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="book" size={20} color={Colors.primary} />
            <Text style={styles.quickActionText}>Educación</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="heart" size={20} color={Colors.primary} />
            <Text style={styles.quickActionText}>Bienestar</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Escribe tu mensaje..."
          placeholderTextColor={Colors.textLight}
          value={message}
          onChangeText={setMessage}
          multiline
        />
        <TouchableOpacity
          style={[styles.sendButton, !message.trim() && styles.sendButtonDisabled]}
          onPress={handleSend}
          disabled={!message.trim()}
        >
          <Ionicons name="send" size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  coachHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  coachAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  coachName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  coachStatus: {
    fontSize: 14,
    color: Colors.success,
  },
  messagesContainer: {
    flex: 1,
  },
  messagesContent: {
    padding: 20,
  },
  userMessage: {
    alignSelf: 'flex-end',
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 16,
    borderBottomRightRadius: 4,
    maxWidth: '80%',
    marginBottom: 10,
  },
  userMessageText: {
    color: Colors.white,
    fontSize: 16,
  },
  coachMessage: {
    alignSelf: 'flex-start',
    maxWidth: '80%',
    marginBottom: 10,
  },
  coachMessageBubble: {
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  coachMessageText: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  messageTime: {
    fontSize: 11,
    color: Colors.textLight,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  quickActions: {
    paddingVertical: 10,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.white,
  },
  quickActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[100],
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  quickActionText: {
    fontSize: 12,
    color: Colors.primary,
    marginLeft: 6,
    fontWeight: '600',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 15,
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.gray[100],
    borderRadius: 20,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    fontSize: 16,
    color: Colors.text,
    marginRight: 10,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: Colors.gray[300],
  },
});

export default CoachScreen;

