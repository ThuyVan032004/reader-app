import type { Guardian } from '../types';

/**
 * Mock-only union of the ten catalog ids. It exists to validate the catalog and
 * asset maps below; ids that cross the data layer (DB rows, store atoms,
 * navigation) are plain `string`.
 */
export type GuardianId =
  'ember' | 'shelldon' | 'bolt' | 'luna' | 'rocky' | 'sage' | 'pip' | 'zippy' | 'goldie' | 'wisp';

type GuardianMock = Omit<Guardian, 'id'> & { id: GuardianId };

export const GUARDIANS: GuardianMock[] = [
  {
    id: 'ember',
    name: 'Ember',
    species: 'Little phoenix',
    ability: 'Second Chance',
    abilityText: 'Read anything today and a missed yesterday will not break your streak.',
    devotion: 'Ash is just a pause between two stories.',
    unlockAt: 5,
    effects: { comeback: true },
  },
  {
    id: 'shelldon',
    name: 'Shelldon',
    species: 'Patient turtle',
    ability: 'Extra Shield',
    abilityText: 'One extra shield each month, capped at 3 shields in total.',
    devotion: 'Slow pages still count. I checked twice.',
    unlockAt: 10,
    effects: { bonusShields: 1, maxShieldsCap: 3 },
  },
  {
    id: 'bolt',
    name: 'Bolt',
    species: 'Spring rabbit',
    ability: 'Quick Refill',
    abilityText: 'Shields refill 25% sooner — about a week earlier each month.',
    devotion: 'A quick hop and your shields are back.',
    unlockAt: 20,
    effects: { shieldResetReduction: 0.25 },
  },
  {
    id: 'luna',
    name: 'Luna',
    species: 'Dusk owl',
    ability: 'Shield Carryover',
    abilityText: 'Keep up to 1 unused shield when a new month begins.',
    devotion: 'I watch the quiet hours so you can rest.',
    unlockAt: 35,
    effects: { carryShields: 1 },
  },
  {
    id: 'rocky',
    name: 'Rocky',
    species: 'Mellow bear',
    ability: 'Weekend Pass',
    abilityText: 'Missed Saturdays and Sundays do not break your streak.',
    devotion: 'Even the mountain sleeps on Sundays.',
    unlockAt: 50,
    effects: { weekendPass: true },
  },
  {
    id: 'sage',
    name: 'Sage',
    species: 'Quiet cat',
    ability: 'Weekly Shield',
    abilityText: 'Reach your weekly reading goal and earn a bonus shield.',
    devotion: 'A full week earns a spare life. Obviously.',
    unlockAt: 70,
    effects: { weeklyGoalShield: true },
  },
  {
    id: 'pip',
    name: 'Pip',
    species: 'Brave penguin',
    ability: 'Auto Bridge',
    abilityText: 'One missed day between two reading days is covered for free.',
    devotion: 'One wobbly step? I lay the ice, you keep walking.',
    unlockAt: 100,
    effects: { autoBridgeDays: 1 },
  },
  {
    id: 'zippy',
    name: 'Zippy',
    species: 'Sly fox',
    ability: 'Double Goal',
    abilityText: 'Read twice your daily goal and earn a bonus shield for the day.',
    devotion: 'Clever is just generous, faster.',
    unlockAt: 140,
    effects: { doubleGoalShield: true },
  },
  {
    id: 'goldie',
    name: 'Goldie',
    species: 'Loyal retriever',
    ability: 'Weekly Grace',
    abilityText: 'Your first missed day each week is forgiven.',
    devotion: 'I bring the streak back. That is the whole trick.',
    unlockAt: 200,
    effects: { weeklyGrace: true },
  },
  {
    id: 'wisp',
    name: 'Wisp',
    species: 'Lantern firefly',
    ability: 'Perfect Week',
    abilityText: 'Keep a bonus shield while you read every day for 7 days straight.',
    devotion: 'A steady light never flickers.',
    unlockAt: 365,
    effects: { perfectWeekShields: 1 },
  },
];

/** Lottie idle loops, one per guardian (rendered in-app). */
export const GUARDIAN_LOTTIE: Record<GuardianId, number> = {
  ember: require('@/assets/guardians/ember.json'),
  shelldon: require('@/assets/guardians/shelldon.json'),
  bolt: require('@/assets/guardians/bolt.json'),
  luna: require('@/assets/guardians/luna.json'),
  rocky: require('@/assets/guardians/rocky.json'),
  sage: require('@/assets/guardians/sage.json'),
  pip: require('@/assets/guardians/pip.json'),
  zippy: require('@/assets/guardians/zippy.json'),
  goldie: require('@/assets/guardians/goldie.json'),
  wisp: require('@/assets/guardians/wisp.json'),
};

/** Asset lookups for ids read from the catalog (plain strings, maybe unknown). */
export function guardianLottie(id: string): number | undefined {
  return GUARDIAN_LOTTIE[id as GuardianId];
}
