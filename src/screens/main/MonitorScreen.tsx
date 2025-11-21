import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { Colors } from '../../constants';
import { useApp } from '../../context/AppContext';
import { Ionicons } from '@expo/vector-icons';
import { HealthData } from '../../types';
import { format, parseISO } from 'date-fns';

const MonitorScreen = () => {
  const { user, healthData, addHealthData } = useApp();
  const [glucose, setGlucose] = useState('');
  const [systolic, setSystolic] = useState('');
  const [diastolic, setDiastolic] = useState('');

  const handleAddGlucose = () => {
    if (!glucose) {
      Alert.alert('Error', 'Ingresa un valor de glucosa');
      return;
    }

    const value = parseFloat(glucose);
    if (isNaN(value) || value < 0 || value > 600) {
      Alert.alert('Error', 'Ingresa un valor válido (0-600 mg/dL)');
      return;
    }

    const newData: HealthData = {
      id: Date.now().toString(),
      userId: user?.id || '',
      type: 'glucose',
      value: value,
      timestamp: new Date(),
      source: 'manual',
    };

    addHealthData(newData);
    setGlucose('');
    Alert.alert('Éxito', 'Medición de glucosa registrada');
  };

  const handleAddBloodPressure = () => {
    if (!systolic || !diastolic) {
      Alert.alert('Error', 'Ingresa ambos valores');
      return;
    }

    const sys = parseFloat(systolic);
    const dia = parseFloat(diastolic);

    if (isNaN(sys) || isNaN(dia) || sys < 0 || dia < 0) {
      Alert.alert('Error', 'Ingresa valores válidos');
      return;
    }

    const newData: HealthData = {
      id: Date.now().toString(),
      userId: user?.id || '',
      type: 'bloodPressure',
      value: { systolic: sys, diastolic: dia },
      timestamp: new Date(),
      source: 'manual',
    };

    addHealthData(newData);
    setSystolic('');
    setDiastolic('');
    Alert.alert('Éxito', 'Medición de presión arterial registrada');
  };

  const getGlucoseStatus = (value: number) => {
    if (value < 70) return { color: Colors.error, label: 'Baja' };
    if (value > 180) return { color: Colors.warning, label: 'Alta' };
    return { color: Colors.success, label: 'Normal' };
  };

  const getBPStatus = (systolic: number, diastolic: number) => {
    if (systolic >= 140 || diastolic >= 90) {
      return { color: Colors.error, label: 'Alta' };
    }
    if (systolic >= 120 || diastolic >= 80) {
      return { color: Colors.warning, label: 'Elevada' };
    }
    return { color: Colors.success, label: 'Normal' };
  };

  const recentGlucose = healthData
    .filter((d) => d.type === 'glucose')
    .map((d) => ({
      ...d,
      timestamp: d.timestamp instanceof Date ? d.timestamp : new Date(d.timestamp),
    }))
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  const recentBP = healthData
    .filter((d) => d.type === 'bloodPressure')
    .map((d) => ({
      ...d,
      timestamp: d.timestamp instanceof Date ? d.timestamp : new Date(d.timestamp),
    }))
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Monitor de Salud</Text>
        <Text style={styles.subtitle}>Registra tus mediciones diarias</Text>
      </View>

      {user?.chronicCondition === 'diabetes' || user?.chronicCondition === 'both' ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Glucosa</Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="mg/dL"
              placeholderTextColor={Colors.textLight}
              value={glucose}
              onChangeText={setGlucose}
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddGlucose}>
              <Ionicons name="add-circle" size={24} color={Colors.white} />
              <Text style={styles.addButtonText}>Agregar</Text>
            </TouchableOpacity>
          </View>

          {recentGlucose.length > 0 && (
            <View style={styles.historyContainer}>
              <Text style={styles.historyTitle}>Historial Reciente</Text>
              {recentGlucose.map((data) => {
                const value = data.value as number;
                const status = getGlucoseStatus(value);
                return (
                  <View key={data.id} style={styles.historyItem}>
                    <View style={styles.historyLeft}>
                      <Text style={styles.historyValue}>{value} mg/dL</Text>
                      <Text style={styles.historyTime}>
                        {format(
                          data.timestamp instanceof Date ? data.timestamp : new Date(data.timestamp),
                          'dd/MM/yyyy HH:mm'
                        )}
                      </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: status.color + '20' }]}>
                      <Text style={[styles.statusText, { color: status.color }]}>
                        {status.label}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      ) : null}

      {user?.chronicCondition === 'hypertension' || user?.chronicCondition === 'both' ? (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Presión Arterial</Text>
          <View style={styles.bpInputContainer}>
            <View style={styles.bpInputGroup}>
              <Text style={styles.bpLabel}>Sistólica</Text>
              <TextInput
                style={styles.bpInput}
                placeholder="120"
                placeholderTextColor={Colors.textLight}
                value={systolic}
                onChangeText={setSystolic}
                keyboardType="numeric"
              />
            </View>
            <View style={styles.bpInputGroup}>
              <Text style={styles.bpLabel}>Diastólica</Text>
              <TextInput
                style={styles.bpInput}
                placeholder="80"
                placeholderTextColor={Colors.textLight}
                value={diastolic}
                onChangeText={setDiastolic}
                keyboardType="numeric"
              />
            </View>
          </View>
          <TouchableOpacity style={styles.addButton} onPress={handleAddBloodPressure}>
            <Ionicons name="add-circle" size={24} color={Colors.white} />
            <Text style={styles.addButtonText}>Agregar</Text>
          </TouchableOpacity>

          {recentBP.length > 0 && (
            <View style={styles.historyContainer}>
              <Text style={styles.historyTitle}>Historial Reciente</Text>
              {recentBP.map((data) => {
                const bp = data.value as { systolic: number; diastolic: number };
                const status = getBPStatus(bp.systolic, bp.diastolic);
                return (
                  <View key={data.id} style={styles.historyItem}>
                    <View style={styles.historyLeft}>
                      <Text style={styles.historyValue}>
                        {bp.systolic}/{bp.diastolic} mmHg
                      </Text>
                      <Text style={styles.historyTime}>
                        {format(
                          data.timestamp instanceof Date ? data.timestamp : new Date(data.timestamp),
                          'dd/MM/yyyy HH:mm'
                        )}
                      </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: status.color + '20' }]}>
                      <Text style={[styles.statusText, { color: status.color }]}>
                        {status.label}
                      </Text>
                    </View>
                  </View>
                );
              })}
            </View>
          )}
        </View>
      ) : null}

      <View style={styles.tipCard}>
        <Ionicons name="information-circle" size={24} color={Colors.info} />
        <View style={styles.tipContent}>
          <Text style={styles.tipTitle}>Recomendación</Text>
          <Text style={styles.tipText}>
            Registra tus mediciones a la misma hora cada día para tener un mejor seguimiento de
            tus valores.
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
    marginBottom: 15,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: Colors.gray[100],
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: Colors.text,
    marginRight: 10,
  },
  bpInputContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  bpInputGroup: {
    flex: 1,
    marginRight: 10,
  },
  bpLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 5,
  },
  bpInput: {
    backgroundColor: Colors.gray[100],
    borderRadius: 12,
    padding: 15,
    fontSize: 16,
    color: Colors.text,
  },
  addButton: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    borderRadius: 12,
  },
  addButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  historyContainer: {
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 15,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  historyLeft: {
    flex: 1,
  },
  historyValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  historyTime: {
    fontSize: 12,
    color: Colors.textLight,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  tipCard: {
    backgroundColor: Colors.info + '20',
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

export default MonitorScreen;

