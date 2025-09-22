
import { Birthday } from '../types';

const STORAGE_KEY = 'rememberMeBirthdays';

export const getBirthdays = (): Birthday[] => {
  try {
    const storedBirthdays = localStorage.getItem(STORAGE_KEY);
    return storedBirthdays ? JSON.parse(storedBirthdays) : [];
  } catch (error) {
    console.error('Failed to parse birthdays from localStorage', error);
    return [];
  }
};

export const saveBirthdays = (birthdays: Birthday[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(birthdays));
  } catch (error) {
    console.error('Failed to save birthdays to localStorage', error);
  }
};
