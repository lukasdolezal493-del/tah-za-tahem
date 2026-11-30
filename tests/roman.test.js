import { describe, it, expect } from 'vitest';
import { roman } from '../src/ui/roman.js';

describe('roman', () => {
  it('stupně I–VII', () => {
    expect(['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].map((r, i) => roman(i + 1) === r).every(Boolean)).toBe(true);
    expect(roman(4)).toBe('IV');
    expect(roman(9)).toBe('IX');
    expect(roman(14)).toBe('XIV');
  });
  it('mimo rozsah jako číslo', () => {
    expect(roman(0)).toBe('0');
    expect(roman(40)).toBe('40');
    expect(roman(2.5)).toBe('2.5');
  });
});
