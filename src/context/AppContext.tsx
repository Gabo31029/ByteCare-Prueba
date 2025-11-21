import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User, HealthData, Plan, WellnessIndex } from '../types';
import { STORAGE_KEYS } from '../constants';

interface AppContextType {
  user: User | null;
  plan: Plan | null;
  wellnessIndex: WellnessIndex | null;
  healthData: HealthData[];
  setUser: (user: User | null) => void;
  setPlan: (plan: Plan | null) => void;
  setWellnessIndex: (index: WellnessIndex | null) => void;
  addHealthData: (data: HealthData) => void;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [wellnessIndex, setWellnessIndex] = useState<WellnessIndex | null>(null);
  const [healthData, setHealthData] = useState<HealthData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem(STORAGE_KEYS.USER);
      if (userData) {
        const parsedUser = JSON.parse(userData);
        // Convertir fechas de string a Date
        if (parsedUser.createdAt) {
          parsedUser.createdAt = new Date(parsedUser.createdAt);
        }
        if (parsedUser.updatedAt) {
          parsedUser.updatedAt = new Date(parsedUser.updatedAt);
        }
        setUser(parsedUser);
      }
      
      const healthDataStr = await AsyncStorage.getItem(STORAGE_KEYS.HEALTH_DATA);
      if (healthDataStr) {
        const parsedHealthData = JSON.parse(healthDataStr);
        // Convertir timestamps de string a Date
        const healthDataWithDates = parsedHealthData.map((data: HealthData) => ({
          ...data,
          timestamp: data.timestamp instanceof Date ? data.timestamp : new Date(data.timestamp),
        }));
        setHealthData(healthDataWithDates);
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const addHealthData = (data: HealthData) => {
    const newData = [...healthData, data];
    setHealthData(newData);
    AsyncStorage.setItem(STORAGE_KEYS.HEALTH_DATA, JSON.stringify(newData));
  };

  return (
    <AppContext.Provider
      value={{
        user,
        plan,
        wellnessIndex,
        healthData,
        setUser,
        setPlan,
        setWellnessIndex,
        addHealthData,
        isLoading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

