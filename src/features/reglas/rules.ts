export const abilities = [
  ["strength", "Fuerza"],
  ["dexterity", "Destreza"],
  ["constitution", "Constitución"],
  ["intelligence", "Inteligencia"],
  ["wisdom", "Sabiduría"],
  ["charisma", "Carisma"],
] as const;

export type Ability = (typeof abilities)[number][0];
export type Training = 0 | 1 | 2;

export const skills = [
  ["acrobatics", "Acrobacias", "dexterity"],
  ["animal-handling", "Trato con animales", "wisdom"],
  ["arcana", "Conocimiento arcano", "intelligence"],
  ["athletics", "Atletismo", "strength"],
  ["deception", "Engaño", "charisma"],
  ["history", "Historia", "intelligence"],
  ["insight", "Perspicacia", "wisdom"],
  ["intimidation", "Intimidación", "charisma"],
  ["investigation", "Investigación", "intelligence"],
  ["medicine", "Medicina", "wisdom"],
  ["nature", "Naturaleza", "intelligence"],
  ["perception", "Percepción", "wisdom"],
  ["performance", "Interpretación", "charisma"],
  ["persuasion", "Persuasión", "charisma"],
  ["religion", "Religión", "intelligence"],
  ["sleight-of-hand", "Juego de manos", "dexterity"],
  ["stealth", "Sigilo", "dexterity"],
  ["survival", "Supervivencia", "wisdom"],
] as const satisfies ReadonlyArray<readonly [string, string, Ability]>;

export type Skill = (typeof skills)[number][0];
export const abilityLabels = Object.fromEntries(abilities) as Record<Ability, string>;
export const abilityModifier = (score: number) => Math.floor((score - 10) / 2);
export const proficiencyBonus = (level: number) => 2 + Math.floor((level - 1) / 4);
export const skillBonus = (score: number, level: number, training: Training) =>
  abilityModifier(score) + proficiencyBonus(level) * training;
export const signed = (n: number) => n < 0 ? "−" + Math.abs(n) : "+" + n;
