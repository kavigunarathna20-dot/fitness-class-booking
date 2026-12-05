import type { FitnessClass } from '../types/fitnessClass';
const DATA_URL = '${import.meta.env.BASE_URL}data/classes.json';
export async function fetchClasses(): Promise<FitnessClass[]> {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Could not load classes (status ${response.status}).`);
  }
  return response.json() as Promise<FitnessClass[]>;
}