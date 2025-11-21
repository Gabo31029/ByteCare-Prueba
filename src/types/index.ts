export interface User {
  id: string;
  name: string;
  email: string;
  age: number;
  chronicCondition: 'diabetes' | 'hypertension' | 'both';
  rimacMemberId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface HealthData {
  id: string;
  userId: string;
  type: 'glucose' | 'bloodPressure' | 'symptom' | 'medication';
  value: number | object;
  timestamp: Date;
  source: 'manual' | 'iot' | 'imported';
  metadata?: Record<string, any>;
}

export interface Plan {
  userId: string;
  dailyObjectives: DailyObjective[];
  weeklyGoals: WeeklyGoal[];
  medicationSchedule: MedicationSchedule[];
  createdAt: Date;
  updatedAt: Date;
}

export interface DailyObjective {
  id: string;
  type: 'medication' | 'measurement' | 'exercise' | 'education';
  description: string;
  target: number;
  completed: boolean;
  date: Date;
}

export interface WeeklyGoal {
  id: string;
  description: string;
  target: number;
  current: number;
  weekStart: Date;
}

export interface MedicationSchedule {
  id: string;
  name: string;
  dosage: string;
  times: string[];
  days: number[];
}

export interface EmotionalCheckIn {
  id: string;
  userId: string;
  mood: number; // 1-10
  emotions: string[];
  notes?: string;
  timestamp: Date;
}

export interface CoachInteraction {
  id: string;
  userId: string;
  message: string;
  response: string;
  type: 'chat' | 'education' | 'motivation' | 'alert';
  timestamp: Date;
}

export interface Achievement {
  id: string;
  userId: string;
  type: 'adherence' | 'streak' | 'education' | 'wellness';
  title: string;
  description: string;
  points: number;
  unlockedAt: Date;
}

export interface RimacBenefit {
  id: string;
  type: 'pharmacy' | 'nutrition' | 'telemedicine' | 'psychology';
  title: string;
  description: string;
  discount?: number;
  pointsRequired?: number;
  available: boolean;
}

export interface WellnessIndex {
  userId: string;
  score: number; // 0-100
  adherence: number; // 40%
  activity: number; // 20%
  emotions: number; // 25%
  education: number; // 15%
  date: Date;
}

export interface RiskAlert {
  id: string;
  userId: string;
  type: 'health' | 'emotional' | 'adherence';
  severity: 'low' | 'medium' | 'high';
  message: string;
  recommendation: string;
  timestamp: Date;
  resolved: boolean;
}

