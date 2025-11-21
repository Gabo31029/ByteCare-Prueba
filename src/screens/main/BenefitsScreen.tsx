import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Colors } from '../../constants';
import { Ionicons } from '@expo/vector-icons';
import { RimacBenefit } from '../../types';

const BenefitsScreen = () => {
  const benefits: RimacBenefit[] = [
    {
      id: '1',
      type: 'pharmacy',
      title: 'Descuento en Farmacia',
      description: '20% de descuento en medicamentos para tu condición',
      discount: 20,
      pointsRequired: 100,
      available: true,
    },
    {
      id: '2',
      type: 'nutrition',
      title: 'Consulta Nutricional',
      description: 'Consulta gratuita con nutricionista Rimac',
      pointsRequired: 200,
      available: true,
    },
    {
      id: '3',
      type: 'telemedicine',
      title: 'Telemedicina 24/7',
      description: 'Acceso prioritario a consultas virtuales',
      pointsRequired: 0,
      available: true,
    },
    {
      id: '4',
      type: 'psychology',
      title: 'Telepsicología',
      description: 'Sesión de psicología con descuento del 30%',
      discount: 30,
      pointsRequired: 150,
      available: true,
    },
  ];

  const getBenefitIcon = (type: string) => {
    switch (type) {
      case 'pharmacy':
        return 'medical';
      case 'nutrition':
        return 'restaurant';
      case 'telemedicine':
        return 'videocam';
      case 'psychology':
        return 'people';
      default:
        return 'gift';
    }
  };

  const getBenefitColor = (type: string) => {
    switch (type) {
      case 'pharmacy':
        return Colors.primary;
      case 'nutrition':
        return Colors.secondary;
      case 'telemedicine':
        return Colors.info;
      case 'psychology':
        return Colors.accent;
      default:
        return Colors.textLight;
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Beneficios Rimac</Text>
        <Text style={styles.subtitle}>
          Canjea tus puntos por beneficios exclusivos
        </Text>
      </View>

      <View style={styles.pointsCard}>
        <Text style={styles.pointsLabel}>Tus Puntos</Text>
        <Text style={styles.pointsValue}>350</Text>
        <Text style={styles.pointsDescription}>
          Sigue cumpliendo objetivos para ganar más puntos
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Beneficios Disponibles</Text>

        {benefits.map((benefit) => (
          <TouchableOpacity
            key={benefit.id}
            style={styles.benefitCard}
            disabled={!benefit.available}
          >
            <View
              style={[
                styles.benefitIconContainer,
                { backgroundColor: getBenefitColor(benefit.type) + '20' },
              ]}
            >
              <Ionicons
                name={getBenefitIcon(benefit.type) as any}
                size={32}
                color={getBenefitColor(benefit.type)}
              />
            </View>
            <View style={styles.benefitContent}>
              <Text style={styles.benefitTitle}>{benefit.title}</Text>
              <Text style={styles.benefitDescription}>
                {benefit.description}
              </Text>
              <View style={styles.benefitFooter}>
                {benefit.discount && (
                  <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>
                      {benefit.discount}% OFF
                    </Text>
                  </View>
                )}
                {benefit.pointsRequired > 0 && (
                  <View style={styles.pointsBadge}>
                    <Ionicons name="star" size={16} color={Colors.warning} />
                    <Text style={styles.pointsText}>
                      {benefit.pointsRequired} puntos
                    </Text>
                  </View>
                )}
                {benefit.pointsRequired === 0 && (
                  <Text style={styles.freeText}>Gratis</Text>
                )}
              </View>
            </View>
            <Ionicons
              name="chevron-forward"
              size={24}
              color={Colors.textLight}
            />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recomendaciones para Ti</Text>
        <View style={styles.recommendationCard}>
          <Ionicons name="bulb" size={24} color={Colors.warning} />
          <View style={styles.recommendationContent}>
            <Text style={styles.recommendationTitle}>
              Basado en tu progreso
            </Text>
            <Text style={styles.recommendationText}>
              Te recomendamos agendar una consulta nutricional para optimizar
              tu plan de alimentación.
            </Text>
          </View>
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
  pointsCard: {
    backgroundColor: Colors.primary,
    margin: 20,
    marginTop: 10,
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
  },
  pointsLabel: {
    fontSize: 14,
    color: Colors.white,
    opacity: 0.9,
    marginBottom: 8,
  },
  pointsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 8,
  },
  pointsDescription: {
    fontSize: 12,
    color: Colors.white,
    opacity: 0.8,
    textAlign: 'center',
  },
  section: {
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 15,
  },
  benefitCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.gray[50],
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },
  benefitIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  benefitContent: {
    flex: 1,
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  benefitDescription: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 8,
    lineHeight: 18,
  },
  benefitFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  discountBadge: {
    backgroundColor: Colors.error + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
  },
  discountText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.error,
  },
  pointsBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.warning + '20',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pointsText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.warning,
    marginLeft: 4,
  },
  freeText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.success,
  },
  recommendationCard: {
    flexDirection: 'row',
    backgroundColor: Colors.warning + '20',
    padding: 15,
    borderRadius: 12,
  },
  recommendationContent: {
    flex: 1,
    marginLeft: 15,
  },
  recommendationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  recommendationText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});

export default BenefitsScreen;

