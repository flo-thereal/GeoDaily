import { describe, expect, it } from 'vitest';
import { COUNTRIES, findCountry, findCountryByName } from '../../src/lib/countries';

describe('findCountry', () => {
  it('looks up by ISO code case-insensitively', () => {
    expect(findCountry('fr')?.name).toBe('France');
    expect(findCountry('FR')?.name).toBe('France');
  });
});

describe('findCountryByName', () => {
  it('looks up by exact country name', () => {
    expect(findCountryByName('France')?.code).toBe('FR');
    expect(findCountryByName('Sri Lanka')?.code).toBe('LK');
  });

  it('returns undefined for unknown names', () => {
    expect(findCountryByName('Atlantis')).toBeUndefined();
  });
});

describe('flags', () => {
  // A flag emoji is the two letters of the country code, written in special characters.
  const flagOf = (code: string) =>
    String.fromCodePoint(...[...code].map((letter) => 0x1f1e6 + letter.charCodeAt(0) - 65));

  it('every country has its own flag', () => {
    const wrong = COUNTRIES.filter((c) => c.flagEmoji !== flagOf(c.code)).map((c) => c.name);
    expect(wrong).toEqual([]);
  });
});
