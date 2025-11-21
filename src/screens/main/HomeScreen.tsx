import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { Colors } from '../../constants';
import { useApp } from '../../context/AppContext';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { format } from 'date-fns';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation();
  const { user, wellnessIndex, plan } = useApp();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting('Buenos días');
    } else if (hour < 18) {
      setGreeting('Buenas tardes');
    } else {
      setGreeting('Buenas noches');
    }
  }, []);

  const calculateIBR = () => {
    if (!wellnessIndex) {
      return 75; // Default
    }
    return wellnessIndex.score;
  };

  const getIBRColor = (score: number) => {
    if (score >= 80) return Colors.success;
    if (score >= 60) return Colors.warning;
    return Colors.error;
  };

  const getIBRMessage = (score: number) => {
    if (score >= 80) return '¡Excelente!';
    if (score >= 60) return 'Bien, sigue así';
    return 'Necesitas mejorar';
  };

  const completedObjectives = plan?.dailyObjectives.filter((obj) => obj.completed).length || 0;
  const totalObjectives = plan?.dailyObjectives.length || 0;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>{greeting},</Text>
          <Text style={styles.name}>{user?.name || 'Usuario'}</Text>
        </View>
        <TouchableOpacity 
          onPress={() => {
            (navigation as any).navigate('Profile');
          }}
        >
          <Ionicons name="person-circle-outline" size={32} color={Colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.ibrCard}>
        <Text style={styles.ibrLabel}>Índice de Bienestar Rimac</Text>
        <View style={styles.ibrScoreContainer}>
          <Text style={[styles.ibrScore, { color: getIBRColor(calculateIBR()) }]}>
            {calculateIBR()}
          </Text>
          <Text style={styles.ibrMax}>/100</Text>
        </View>
        <Text style={[styles.ibrMessage, { color: getIBRColor(calculateIBR()) }]}>
          {getIBRMessage(calculateIBR())}
        </Text>
      </View>

      <View style={styles.objectivesCard}>
        <Text style={styles.cardTitle}>Objetivos de Hoy</Text>
        <Text style={styles.objectivesProgress}>
          {completedObjectives} de {totalObjectives} completados
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              { width: `${totalObjectives > 0 ? (completedObjectives / totalObjectives) * 100 : 0}%` },
            ]}
          />
        </View>
        {plan?.dailyObjectives.slice(0, 3).map((objective) => (
          <View key={objective.id} style={styles.objectiveItem}>
            <Ionicons
              name={objective.completed ? 'checkmark-circle' : 'ellipse-outline'}
              size={24}
              color={objective.completed ? Colors.success : Colors.textLight}
            />
            <Text
              style={[
                styles.objectiveText,
                objective.completed && styles.objectiveTextCompleted,
              ]}
            >
              {objective.description}
            </Text>
          </View>
        ))}
        <TouchableOpacity
          style={styles.viewAllButton}
          onPress={() => {
            (navigation as any).navigate('MainTabs', { screen: 'Monitor' });
          }}
        >
          <Text style={styles.viewAllText}>Ver todos los objetivos</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.cardTitle}>Acciones Rápidas</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              (navigation as any).navigate('MainTabs', { screen: 'Monitor' });
            }}
          >
            <Ionicons name="pulse" size={32} color={Colors.primary} />
            <Text style={styles.actionText}>Registrar Medición</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              (navigation as any).navigate('MainTabs', { screen: 'Coach' });
            }}
          >
            <Ionicons name="chatbubbles" size={32} color={Colors.secondary} />
            <Text style={styles.actionText}>Hablar con Coach</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              (navigation as any).navigate('MainTabs', { screen: 'Wellness' });
            }}
          >
            <Ionicons name="heart" size={32} color={Colors.accent} />
            <Text style={styles.actionText}>Check-in Emocional</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => {
              (navigation as any).navigate('MainTabs', { screen: 'Benefits' });
            }}
          >
            <Ionicons name="gift" size={32} color={Colors.warning} />
            <Text style={styles.actionText}>Beneficios Rimac</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.tipCard}>
        <Ionicons name="bulb" size={24} color={Colors.warning} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Tip del Día</Text>
          <Text style={styles.tipText}>
            Recuerda medir tu glucosa antes de las comidas principales para tener un mejor control.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: Colors.white,
  },
  greeting: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  ibrCard: {
    backgroundColor: Colors.white,
    margin: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  ibrLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 10,
  },
  ibrScoreContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 10,
  },
  ibrScore: {
    fontSize: 48,
    fontWeight: 'bold',
  },
  ibrMax: {
    fontSize: 24,
    color: Colors.textLight,
    marginLeft: 5,
  },
  ibrMessage: {
    fontSize: 16,
    fontWeight: '600',
  },
  objectivesCard: {
    backgroundColor: Colors.white,
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  objectivesProgress: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 10,
  },
  progressBar: {
    height: 8,
    backgroundColor: Colors.gray[200],
    borderRadius: 4,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 4,
  },
  objectiveItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  objectiveText: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 12,
    flex: 1,
  },
  objectiveTextCompleted: {
    textDecorationLine: 'line-through',
    color: Colors.textLight,
  },
  viewAllButton: {
    marginTop: 10,
    paddingVertical: 10,
  },
  viewAllText: {
    color: Colors.primary,
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  quickActions: {
    backgroundColor: Colors.white,
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (width - 80) / 2,
    backgroundColor: Colors.gray[50],
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  actionText: {
    fontSize: 12,
    color: Colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  tipCard: {
    backgroundColor: Colors.warning + '20',
    margin: 20,
    marginTop: 0,
    padding: 20,
    borderRadius: 16,
    flexDirection: 'row',
  },
  tipContent: {
    flex: 1,
    marginLeft: 15,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 5,
  },
  tipText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});

export default HomeScreen;

