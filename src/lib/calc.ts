/**
 * Calculator arithmetic, shared by the server render (default figures that
 * show without JavaScript) and the browser script. Plain arithmetic on the
 * reader's inputs; nothing here is a forecast.
 */

export interface HourlyInputs {
  timekeepers: number;
  rate: number;
  /** Unlogged billable hours per timekeeper per day */
  hoursPerDay: number;
  /** Hours a month spent typing entries */
  typingHours: number;
  workingDays: number;
  /** Share of found time billed and collected, 0 to 100 */
  collected: number;
}

export interface CapacityInputs {
  matters: number;
  minutesPerMatter: number;
  hourValue: number;
}

export interface HourlyResult {
  hoursMonth: number;
  dollarsMonth: number;
  hoursYear: number;
  dollarsYear: number;
  typingHours: number;
  typingValue: number;
}

export interface CapacityResult {
  hoursMonth: number;
  hoursYear: number;
  valueMonth: number;
  valueYear: number;
}

const round1 = (n: number) => Math.round(n * 10) / 10;

export function hourly(i: HourlyInputs): HourlyResult {
  const hoursMonth = round1(i.timekeepers * i.hoursPerDay * i.workingDays);
  const dollarsMonth = Math.round(hoursMonth * i.rate * (i.collected / 100));
  return {
    hoursMonth,
    dollarsMonth,
    hoursYear: round1(hoursMonth * 12),
    dollarsYear: dollarsMonth * 12,
    typingHours: i.typingHours,
    typingValue: Math.round(i.typingHours * i.rate),
  };
}

export function capacity(i: CapacityInputs): CapacityResult {
  const hoursMonth = round1((i.matters * i.minutesPerMatter) / 60);
  const valueMonth = Math.round(hoursMonth * i.hourValue);
  return {
    hoursMonth,
    hoursYear: round1(hoursMonth * 12),
    valueMonth,
    valueYear: valueMonth * 12,
  };
}

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const num = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const int = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });

export const fmt = {
  usd: (n: number) => usd.format(n),
  hours: (n: number) => num.format(n),
  int: (n: number) => int.format(n),
  /** 0.4 -> "24 minutes" */
  minutes: (hours: number) => `${int.format(Math.round(hours * 60))} minutes`,
};

export type Unit = 'int' | 'usd' | 'hours' | 'days' | 'pct' | 'minutes';

/** How an input value reads next to its label (and to screen readers). */
export function formatValue(unit: Unit, v: number): string {
  switch (unit) {
    case 'usd':
      return usd.format(v);
    case 'hours':
      return `${num.format(v)} ${v === 1 ? 'hour' : 'hours'}`;
    case 'days':
      return `${int.format(v)} days`;
    case 'pct':
      return `${int.format(v)}%`;
    case 'minutes':
      return `${int.format(v)} minutes`;
    default:
      return int.format(v);
  }
}

const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
/** Spell out one to nine at the start of a sentence, as house style. */
export function count(n: number, capital = false): string {
  const w = Number.isInteger(n) && n >= 0 && n < 10 ? words[n]! : int.format(n);
  return capital ? w.charAt(0).toUpperCase() + w.slice(1) : w;
}

export function hourlySummary(i: HourlyInputs, r: HourlyResult): string {
  const people = i.timekeepers === 1 ? 'One timekeeper' : `${count(i.timekeepers, true)} timekeepers`;
  const each = i.timekeepers === 1 ? '' : ' each';
  return `${people}${each} leaving ${num.format(i.hoursPerDay)} hours a day unrecorded, over ${int.format(i.workingDays)} working days, is ${num.format(r.hoursMonth)} hours a month. At ${usd.format(i.rate)} an hour, with ${int.format(i.collected)}% billed and collected, that is ${usd.format(r.dollarsMonth)} a month.`;
}

export function capacitySummary(i: CapacityInputs, r: CapacityResult): string {
  return `${int.format(i.matters)} new matters a month at ${int.format(i.minutesPerMatter)} minutes of admin each is ${num.format(r.hoursMonth)} hours a month. At ${usd.format(i.hourValue)} an hour, that time is worth ${usd.format(r.valueMonth)} a month.`;
}
