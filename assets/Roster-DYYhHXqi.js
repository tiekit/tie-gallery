var e=`.air-studio {
  --night: #15161f;
  --line: #343640;
  --lime: #d5fa81;
  --mist: #b4b6c9;
  --coral: #ffa08f;
  --mono: 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;
  container: station / inline-size;
  color-scheme: dark;
  color: #f6f6fd;
  background: var(--night);
  border-radius: 20px;
  padding: clamp(14px, 3.6%, 36px);
  width: 100%;
  max-width: 1080px;
  margin: auto;
  min-width: 0;
  font:
    14px/1.35 'Helvetica Neue',
    Arial,
    sans-serif;
  font-variant-numeric: tabular-nums;
  & *,
  & *::before,
  & *::after {
    box-sizing: border-box;
  }
  & h2,
  & ul,
  & p {
    margin: 0;
  }
  & h2 {
    color: inherit;
    font-size: clamp(28px, 5cqi, 50px);
    line-height: 1;
    letter-spacing: -0.055em;
    font-weight: 600;
  }
  & [data-slot='Day'] {
    --tile: #243749;
    --accent: #90d2ff;
  }
  & [data-slot='Swing'] {
    --tile: #3b3027;
    --accent: #ffc780;
  }
  & [data-slot='Night'] {
    --tile: #352c4c;
    --accent: #c5a7ff;
  }
  & [data-slot='Off'] {
    --tile: #1e202b;
    --accent: #9193a8;
  }
  & form {
    min-width: 0;
  }
}

.air-mast {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
  padding-bottom: 24px;
}

.air-station {
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font:
    900 14px/1 Arial,
    sans-serif;
  letter-spacing: 0.035em;
  text-transform: uppercase;
  color: var(--lime);
  & svg {
    width: 44px;
    fill: currentColor;
  }
}

.air-date {
  display: grid;
  gap: 4px;
  text-align: right;
  & strong {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: -0.025em;
  }
  & span {
    color: var(--mist);
    font: 12px/1.4 var(--mono);
  }
}

.air-legend {
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
  padding: 0 0 18px;
  list-style: none;
  & li {
    display: flex;
    gap: 6px;
    align-items: center;
    color: var(--mist);
    font: 12px/1 var(--mono);
  }
  & b {
    font:
      600 13px/1 Arial,
      sans-serif;
    color: var(--accent);
  }
  & svg {
    width: 17px;
    color: var(--accent);
  }
}

.air-scroll {
  overflow-x: auto;
  border-block: 1px solid var(--line);
}

.air-table {
  border-collapse: collapse;
  table-layout: fixed;
  width: 100%;
  min-width: 282px;
  text-align: center;
  font-size: inherit;
  & th,
  & td {
    padding: 7px 4px;
    vertical-align: middle;
  }
  & th:first-child {
    text-align: left;
    width: 20%;
    padding-left: 0;
  }
  & :is(th, td):last-child {
    width: 7%;
    text-align: right;
    padding-right: 0;
  }
  & thead th,
  & tfoot th {
    font: 600 11px/1.2 var(--mono);
    color: var(--mist);
    text-transform: uppercase;
    letter-spacing: 0.065em;
    padding-block: 14px;
  }
  & thead abbr {
    text-decoration: none;
  }
  & thead b {
    display: block;
    color: #fff;
    margin-top: 4px;
    font:
      600 16px/1 Arial,
      sans-serif;
  }
  & tbody tr {
    border-block: 1px solid var(--line);
  }
  & tbody tr:focus-within {
    background: #ffffff04;
  }
  & .air-hours {
    color: #ebecf6;
    font: 600 15px var(--mono);
  }
  & .air-hours[data-over='true'] {
    color: var(--coral);
  }
}

.air-person {
  display: flex;
  align-items: center;
  gap: 10px;
  & b {
    font-weight: 600;
  }
  & small {
    display: block;
    color: var(--mist);
    font-size: 12px;
    font-weight: 400;
  }
}

.air-avatar {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: #9fd8fb;
  color: #131421;
  font-size: 12px;
  font-weight: 700;
  tr:nth-child(2) & {
    background: #f5b995;
  }
  tr:nth-child(3) & {
    background: #bcabf6;
  }
  tr:nth-child(4) & {
    background: #edacc9;
  }
  tr:nth-child(5) & {
    background: #a1dcc5;
  }
}

.air-cell {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 40px;
  gap: 6px;
  background: var(--tile);
  color: var(--accent);
  border-radius: 7px;
  font: 600 13px var(--mono);
  & svg {
    width: 18px;
  }
  & [aria-hidden]:empty {
    display: none;
  }
  & select {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    font-size: 16px;
    cursor: pointer;
    opacity: 0;
  }
  &:hover {
    filter: brightness(1.3);
  }
  &:focus-within {
    outline: 2px solid var(--lime);
    outline-offset: 1px;
  }
  &:has([aria-invalid='true']) {
    box-shadow: inset 0 0 0 1px var(--coral);
  }
}

.air-tick {
  display: block;
  width: 16px;
  color: var(--lime);
  margin: auto;
}
.air-gap {
  display: flex;
  gap: 4px;
  align-items: center;
  justify-content: center;
  color: var(--coral);
  font: bold 14px var(--mono);
  & svg {
    width: 16px;
  }
}

.air-studio .air-error {
  margin-top: 14px;
  color: var(--coral);
  font-weight: 600;
}

.air-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 20px;
  & p {
    flex: 1;
    color: var(--mist);
    font-size: 13px;
  }
  & strong {
    color: var(--lime);
  }
  & button {
    display: flex;
    align-items: center;
    gap: 10px;
    border: 1px solid #494b5b;
    border-radius: 8px;
    padding: 0 16px;
    height: 42px;
    color: inherit;
    font:
      600 14px Arial,
      sans-serif;
    cursor: pointer;
    background: transparent;
  }
  & button[type='submit'] {
    color: #18220a;
    background: var(--lime);
    border-color: transparent;
  }
  & button:disabled {
    opacity: 0.58;
    cursor: default;
  }
  & button:hover:enabled {
    border-color: white;
  }
  & button:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 3px;
  }
  & svg {
    width: 18px;
  }
}

@container station (max-width: 730px) {
  .air-avatar {
    display: none;
  }
  .air-table th,
  .air-table td {
    padding-inline: 2px;
  }
  .air-cell {
    gap: 3px;
  }
  .air-cell svg {
    width: 16px;
  }
}

@container station (max-width: 600px) {
  .air-cell span {
    display: none;
  }
  .air-actions {
    flex-wrap: wrap;
  }
  .air-actions p {
    flex-basis: 100%;
  }
  .air-actions button[type='submit'] {
    flex: 1;
    justify-content: center;
  }
  .air-legend {
    gap: 10px 14px;
  }
  .air-date strong {
    font-size: 14px;
  }
  .air-table th:first-child {
    width: 21%;
  }
}

@container station (max-width: 460px) {
  .air-studio h2 {
    font-size: 26px;
  }
  .air-station {
    font-size: 12px;
    margin-bottom: 10px;
  }
  .air-mast {
    padding-bottom: 18px;
    flex-wrap: wrap;
  }
  .air-date strong {
    font-size: 13px;
  }
  .air-date span {
    font-size: 10px;
  }
  .air-legend {
    display: grid;
    grid-template-columns: auto auto;
    gap: 8px;
    & li {
      font-size: 11px;
    }
  }
  .air-person {
    font-size: 12px;
  }
  .air-person small {
    display: none;
  }
  .air-table th,
  .air-table td {
    padding-inline: 1px;
  }
  .air-table thead th,
  .air-table tfoot th {
    font-size: 10px;
    letter-spacing: 0;
  }
  .air-table thead b,
  .air-table .air-hours {
    font-size: 13px;
  }
  .air-cell {
    border-radius: 5px;
  }
  .air-gap {
    gap: 0;
    font-size: 12px;
  }
  .air-gap svg {
    width: 13px;
  }
}
`;export{e as default};