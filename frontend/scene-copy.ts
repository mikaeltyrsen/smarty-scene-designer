import type { Scene } from './types';

/** Copies settings without sharing editable arrays or changing the source scene. */
export function createSceneCopy(source: Scene, id: string): Scene {
  return { ...structuredClone(source), id, name: '' };
}
