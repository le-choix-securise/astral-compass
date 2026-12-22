import { describe, expect, it } from 'vitest';
import { clampBirthDay, getDaysInBirthMonth } from './birth-date';

describe('date de naissance', () => {
  it('utilise 29 jours en février lors d’une année bissextile', () => {
    expect(getDaysInBirthMonth(1, 2024)).toBe(29);
  });

  it('utilise 28 jours en février lors d’une année commune', () => {
    expect(getDaysInBirthMonth(1, 2023)).toBe(28);
  });

  it('ramène le 31 au dernier jour valide d’un mois de 30 jours', () => {
    expect(clampBirthDay(31, 3, 2024)).toBe(30);
  });
});
