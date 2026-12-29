var e=`/** @jsxImportSource @solidjs/web */
import type { JSX } from '@solidjs/web';

const marks = [
  ['#4152df', 'M2 20 11 4h4L6 20zm7 0 7-12 6 12z'],
  ['#0c8a68', 'M11 21C2 20 2 10 2 10c7 0 9 5 9 11zm2 0C10 10 15 4 22 3c0 9-2 15-9 18z'],
  ['#df5a26', 'M12 2 23 21H1zm0 7-5 9h10z'],
  ['#8854dd', 'M12 1 22 7v10l-10 6-10-6V7zm0 5L6 9v6l6 3 6-3V9z'],
  ['#ce457a', 'M12 1 15 9 23 12 15 15 12 23 9 15 1 12 9 9z'],
  ['#167fae', 'M2 17h20v4H2zM2 10h14v4H2zM2 3h8v4H2z'],
] as const;

const projectMarks: Record<string, number> = {
  zenith: 0,
  juniper: 1,
  beacon: 2,
  cobalt: 3,
  drift: 4,
  atlas: 5,
};

export function ProjectMark(props: { id: string }): JSX.Element {
  const [color, path] = marks[projectMarks[props.id] ?? props.id.charCodeAt(0) % marks.length]!;
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" style={{ color }}>
      <path fill="currentColor" fill-rule="evenodd" d={path} />
    </svg>
  );
}
`;export{e as default};