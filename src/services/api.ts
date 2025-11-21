// Mock API service - En producción esto se conectaría con AWS API Gateway
import { User, HealthData, Plan, WellnessIndex, RimacBenefit } from '../types';
import { API_BASE_URL } from '../constants';

class ApiService {
  private baseUrl = API_BASE_URL;

  // User endpoints
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: '1',
            name: 'Usuario Demo',
            email,
            age: 45,
            chronicCondition: 'diabetes',
            createdAt: new Date(),
            updatedAt: new Date(),
          },
          token: 'mock_token_' + Date.now(),
        });
      }, 1000);
    });
  }

  async register(userData: Partial<User>): Promise<{ user: User; token: string }> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        const newUser: User = {
          id: Date.now().toString(),
          name: userData.name || '',
          email: userData.email || '',
          age: userData.age || 0,
          chronicCondition: userData.chronicCondition || 'diabetes',
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        resolve({
          user: newUser,
          token: 'mock_token_' + Date.now(),
        });
      }, 1000);
    });
  }

  async getUser(userId: string): Promise<User> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: userId,
          name: 'Usuario Demo',
          email: 'demo@example.com',
          age: 45,
          chronicCondition: 'diabetes',
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }, 500);
    });
  }

  // Health data endpoints
  async saveHealthData(data: HealthData): Promise<HealthData> {
    // Mock implementation - En producción esto guardaría en DynamoDB
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(data);
      }, 500);
    });
  }

  async getHealthData(userId: string, type?: string): Promise<HealthData[]> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([]);
      }, 500);
    });
  }

  // Plan endpoints
  async getPlan(userId: string): Promise<Plan> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          userId,
          dailyObjectives: [
            {
              id: '1',
              type: 'medication',
              description: 'Tomar Metformina (mañana)',
              target: 1,
              completed: false,
              date: new Date(),
            },
            {
              id: '2',
              type: 'measurement',
              description: 'Medir glucosa antes del desayuno',
              target: 1,
              completed: false,
              date: new Date(),
            },
            {
              id: '3',
              type: 'education',
              description: 'Completar microlección del día',
              target: 1,
              completed: false,
              date: new Date(),
            },
          ],
          weeklyGoals: [
            {
              id: '1',
              description: '7 días de adherencia completa',
              target: 7,
              current: 0,
              weekStart: new Date(),
            },
          ],
          medicationSchedule: [
            {
              id: '1',
              name: 'Metformina',
              dosage: '500mg',
              times: ['08:00', '20:00'],
              days: [1, 2, 3, 4, 5, 6, 7],
            },
          ],
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }, 500);
    });
  }

  // Wellness index
  async getWellnessIndex(userId: string): Promise<WellnessIndex> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          userId,
          score: 75,
          adherence: 80,
          activity: 70,
          emotions: 75,
          education: 60,
          date: new Date(),
        });
      }, 500);
    });
  }

  // Benefits
  async getBenefits(): Promise<RimacBenefit[]> {
    // Mock implementation
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve([
          {
            id: '1',
            type: 'pharmacy',
            title: 'Descuento en Farmacia',
            description: '20% de descuento en medicamentos',
            discount: 20,
            pointsRequired: 100,
            available: true,
          },
          {
            id: '2',
            type: 'nutrition',
            title: 'Consulta Nutricional',
            description: 'Consulta gratuita con nutricionista',
            pointsRequired: 200,
            available: true,
          },
        ]);
      }, 500);
    });
  }
}

export const apiService = new ApiService();

