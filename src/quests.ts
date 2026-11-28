// Daily quests: three small goals that refresh each day and pay gems.
export type QuestStat = 'taps' | 'fish' | 'upgrades' | 'lucky' | 'ads' | 'species';

export interface DailyState {
  day: string;                               // local date, e.g. "2026-11-28"
  taps: number; fish: number; upgrades: number; lucky: number; ads: number; species: number;
  claimed: string[];                         // quest ids already paid today
  bonus: boolean;                            // the "all three done" bonus was paid
}
export const newDaily = (day = ''): DailyState => ({ day, taps: 0, fish: 0, upgrades: 0, lucky: 0, ads: 0, species: 0, claimed: [], bonus: false });

export interface QuestDef { id: string; text: string; stat: QuestStat; target: number; gems: number }
export const QUEST_POOL: QuestDef[] = [
  { id: 'tap50',   text: 'Tap the sea 50 times',        stat: 'taps',     target: 50,  gems: 3 },
  { id: 'tap200',  text: 'Tap the sea 200 times',       stat: 'taps',     target: 200, gems: 6 },
  { id: 'fish100', text: 'Catch 100 fish',              stat: 'fish',     target: 100, gems: 3 },
  { id: 'fish500', text: 'Catch 500 fish',              stat: 'fish',     target: 500, gems: 5 },
  { id: 'up10',    text: 'Buy 10 station levels',       stat: 'upgrades', target: 10,  gems: 3 },
  { id: 'up30',    text: 'Buy 30 station levels',       stat: 'upgrades', target: 30,  gems: 6 },
  { id: 'lucky1',  text: 'Catch a lucky boat',          stat: 'lucky',    target: 1,   gems: 4 },
  { id: 'ad1',     text: 'Watch one reward ad',         stat: 'ads',      target: 1,   gems: 4 },
  { id: 'new1',    text: 'Discover a new kind of fish', stat: 'species',  target: 1,   gems: 6 },
];
export const ALL_DONE_BONUS = 10;

/** The same three quests for everyone on a given day (never two of the same kind). */
export function questsForDay(day: string): QuestDef[] {
  let h = 2166136261;
  for (const ch of day) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0; }
  const rnd = () => { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; };
  const pool = [...QUEST_POOL], out: QuestDef[] = [];
  while (out.length < 3 && pool.length) {
    const q = pool.splice(Math.floor(rnd() * pool.length), 1)[0];
    if (!out.some(o => o.stat === q.stat)) out.push(q);
  }
  return out;
}

export const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
