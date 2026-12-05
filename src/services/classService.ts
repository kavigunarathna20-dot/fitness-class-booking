import type { FitnessClass } from '../types/fitnessClass';

export type ClassInput = Omit<FitnessClass, 'id'>;

const DATA_URL = `${import.meta.env.BASE_URL}data/classes.json`;
const DELAY_MS = 400;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchClasses(): Promise<FitnessClass[]> {
  const response = await fetch(DATA_URL);
  if (!response.ok) {
    throw new Error(`Could not load classes (status ${response.status}).`);
  }
  return response.json() as Promise<FitnessClass[]>;
}

export async function createClass(input: ClassInput): Promise<FitnessClass> {
  await wait(DELAY_MS);
  return { ...input, id: Date.now() };
}

export async function updateClass(updated: FitnessClass): Promise<FitnessClass> {
  await wait(DELAY_MS);
  return updated;
}

export async function deleteClass(id: number): Promise<number> {
  await wait(DELAY_MS);
  return id;
}