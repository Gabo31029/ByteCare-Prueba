import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Colors } from '../../constants';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../hooks/useAuth';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';

const ProfileScreen = () => {
  const { user, wellnessIndex } = useApp();
  const { logout } = useAuth();
  const navigation = useNavigation();

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que deseas cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: async () => {
            await logout();
          },
        },
      ]
    );
  };

  const getConditionLabel = (condition: string) => {
    switch (condition) {
      case 'diabetes':
        return 'Diabetes';
      case 'hypertension':
        return 'Hipertensión';
      case 'both':
        return 'Diabetes e Hipertensión';
      default:
        return condition;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={48} color={Colors.primary} />
          </View>
        </View>
        <Text style={styles.name}>{user?.name || 'Usuario'}</Text>
        <Text style={styles.email}>{user?.email || ''}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información Personal</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Edad</Text>
          <Text style={styles.infoValue}>{user?.age || 'N/A'} años</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Condición</Text>
          <Text style={styles.infoValue}>
            {user ? getConditionLabel(user.chronicCondition) : 'N/A'}
          </Text>
        </View>
        {user?.rimacMemberId && (
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>ID Rimac</Text>
            <Text style={styles.infoValue}>{user.rimacMemberId}</Text>
          </View>
        )}
      </View>

      {wellnessIndex && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Índice de Bienestar Rimac</Text>
          <View style={styles.ibrBreakdown}>
            <View style={styles.ibrItem}>
              <Text style={styles.ibrItemLabel}>Adherencia</Text>
              <Text style={styles.ibrItemValue}>
                {wellnessIndex.adherence.toFixed(0)}%
              </Text>
            </View>
            <View style={styles.ibrItem}>
              <Text style={styles.ibrItemLabel}>Actividad</Text>
              <Text style={styles.ibrItemValue}>
                {wellnessIndex.activity.toFixed(0)}%
              </Text>
            </View>
            <View style={styles.ibrItem}>
              <Text style={styles.ibrItemLabel}>Emociones</Text>
              <Text style={styles.ibrItemValue}>
                {wellnessIndex.emotions.toFixed(0)}%
              </Text>
            </View>
            <View style={styles.ibrItem}>
              <Text style={styles.ibrItemLabel}>Educación</Text>
              <Text style={styles.ibrItemValue}>
                {wellnessIndex.education.toFixed(0)}%
              </Text>
            </View>
          </View>
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Configuración</Text>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="notifications-outline" size={24} color={Colors.text} />
          <Text style={styles.menuItemText}>Notificaciones</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="lock-closed-outline" size={24} color={Colors.text} />
          <Text style={styles.menuItemText}>Privacidad y Seguridad</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="help-circle-outline" size={24} color={Colors.text} />
          <Text style={styles.menuItemText}>Ayuda y Soporte</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Ionicons name="document-text-outline" size={24} color={Colors.text} />
          <Text style={styles.menuItemText}>Términos y Condiciones</Text>
          <Ionicons name="chevron-forward" size={24} color={Colors.textLight} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={24} color={Colors.error} />
        <Text style={styles.logoutText}>Cerrar Sesión</Text>
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>RIMAC Vida Continua v1.0.0</Text>
        <Text style={styles.footerText}>© 2024 Rimac Seguros</Text>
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
    padding: 30,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  avatarContainer: {
    marginBottom: 15,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.primary + '33',
    justifyContent: 'center',
    alignItems: 'center',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 5,
  },
  email: {
    fontSize: 14,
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
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  infoLabel: {
    fontSize: 16,
    color: Colors.textSecondary,
  },
  infoValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  ibrBreakdown: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  ibrItem: {
    width: '48%',
    backgroundColor: Colors.gray[50],
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  ibrItemLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 5,
  },
  ibrItemValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuItemText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    marginLeft: 15,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.white,
    margin: 20,
    marginTop: 0,
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.error,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.error,
    marginLeft: 10,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
  },
  footerText: {
    fontSize: 12,
    color: Colors.textLight,
    marginBottom: 5,
  },
});

export default ProfileScreen;

