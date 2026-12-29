var e=`export const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const SHIFTS = ['Day', 'Swing', 'Night', 'Off'] as const;
export type Shift = (typeof SHIFTS)[number];
export const TIMES = { Day: '06–14', Swing: '14–22', Night: '22–06', Off: '' };

export const CREW = [
  {
    name: 'Mina Park',
    role: 'Presenter',
    week: ['Day', 'Day', 'Swing', 'Off', 'Off', 'Night', 'Off'],
  },
  {
    name: 'Theo Ellis',
    role: 'Producer',
    week: ['Swing', 'Off', 'Night', 'Night', 'Off', 'Day', 'Off'],
  },
  { name: 'Luca Ray', role: 'DJ', week: ['Night', 'Night', 'Off', 'Off', 'Day', 'Off', 'Swing'] },
  {
    name: 'Zoë Lin',
    role: 'Producer',
    week: ['Off', 'Swing', 'Off', 'Day', 'Swing', 'Off', 'Night'],
  },
  {
    name: 'Bea Cole',
    role: 'Presenter',
    week: ['Off', 'Off', 'Day', 'Swing', 'Off', 'Swing', 'Day'],
  },
] as const;

export const DRAFT = CREW.flatMap(({ week }) => [...week]);

export function shiftAt(plan: readonly Shift[], row: number, day: number): Shift {
  return plan[row * DAYS.length + day] ?? 'Off';
}

export function hours(plan: readonly Shift[], row: number): number {
  return DAYS.filter((_, day) => shiftAt(plan, row, day) !== 'Off').length * 8;
}

export function coverage(plan: readonly Shift[], day: number) {
  const assigned = CREW.map((_, row) => shiftAt(plan, row, day));
  for (const shift of SHIFTS) {
    if (shift === 'Off') continue;
    const count = assigned.filter((value) => value === shift).length;
    if (count !== 1) return { shift, duplicate: count > 1 };
  }
  return undefined;
}

export function problem(plan: readonly Shift[]): string | undefined {
  for (const [day, name] of DAYS.entries()) {
    const gap = coverage(plan, day);
    if (gap)
      return gap.duplicate
        ? \`Choose just one host for the \${gap.shift.toLowerCase()} shift on \${name}.\`
        : \`Assign a host to the \${gap.shift.toLowerCase()} shift on \${name}.\`;
  }
  const longWeek = CREW.find((_, row) => hours(plan, row) > 40);
  return longWeek ? \`\${longWeek.name} is over 40 hours. Move a shift to another host.\` : undefined;
}
`;export{e as default};