var e=`.nw {
  color-scheme: light;
  --background: #fff;
  --foreground: #212327;
  --popover: #fff;
  --primary: #006fff;
  --primary-foreground: #fff;
  --muted: #f4f5f6;
  --muted-foreground: #5c636b;
  --accent: #e8f1ff;
  --accent-foreground: #212327;
  --destructive: #c8102e;
  --border: #e3e5e8;
  --input: #cbced3;
  --ring: #006fff33;
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  overflow: clip;
  border: 1px solid var(--border);
  border-radius: 10px;
  color: var(--foreground);
  background: var(--background);
  font:
    13px/1.4 'Inter',
    ui-sans-serif,
    system-ui,
    sans-serif;
  & .nw-rail {
    grid-row: 1 / span 2;
    display: grid;
    align-content: start;
    gap: 6px;
    padding: 12px 8px;
    border-right: 1px solid var(--border);
    background: var(--muted);
    & svg {
      width: 32px;
      padding: 6px;
      border-radius: 6px;
      fill: none;
      stroke: var(--muted-foreground);
      stroke-width: 1.3;
    }
    & [data-on] {
      stroke: var(--primary);
      background: var(--accent);
    }
  }
  & .nw-main {
    min-width: 0;
    padding: 18px 20px;
    & header {
      display: flex;
      align-items: baseline;
      gap: 10px;
      margin-bottom: 14px;
      & span {
        flex: 1;
        color: var(--muted-foreground);
      }
    }
    & h2 {
      margin: 0;
      font-size: 18px;
      font-weight: 650;
    }
  }
  & button:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 1px;
  }
  & .nw-new {
    padding: 4px 0;
    border: 0;
    color: var(--primary);
    background: none;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    &:disabled {
      color: var(--muted-foreground);
      cursor: default;
    }
  }
  & .nw-scroll {
    overflow-x: auto;
  }
  & table {
    width: 100%;
    border-collapse: collapse;
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
    & th,
    & td {
      height: 36px;
      padding: 0 10px;
      border-bottom: 1px solid var(--border);
      text-align: start;
      font-weight: 400;
    }
    & thead th {
      height: 30px;
      color: var(--muted-foreground);
      font-size: 12px;
    }
    & tr[data-on] {
      background: var(--accent);
    }
    & button {
      width: 100%;
      height: 35px;
      padding: 0;
      border: 0;
      color: inherit;
      background: none;
      font: inherit;
      font-weight: 600;
      text-align: start;
      cursor: pointer;
      &:disabled {
        cursor: not-allowed;
      }
    }
  }
  & .nw-topology {
    display: block;
    width: 100%;
    max-width: 640px;
    margin: 24px auto 0;
    & .nw-link {
      fill: none;
      stroke: var(--input);
      stroke-width: 1.5;
      &[data-off] {
        stroke-dasharray: 3 4;
      }
      &[data-on] {
        stroke: var(--primary);
        stroke-width: 2;
      }
    }
    & .nw-device {
      fill: #fff;
      stroke: #8b929b;
      stroke-width: 1.3;
      & circle {
        stroke: var(--primary);
        stroke-width: 2;
      }
    }
    & text {
      fill: var(--muted-foreground);
      font-size: 12px;
    }
    & .nw-node {
      & circle {
        fill: #fff;
        stroke: var(--input);
        stroke-width: 1.5;
      }
      & text {
        text-anchor: middle;
        &:first-of-type {
          font-size: 10px;
        }
      }
      &[data-on] {
        & circle {
          fill: var(--primary);
          stroke: var(--primary);
        }
        & text {
          fill: var(--foreground);
          font-weight: 600;
        }
        & text:first-of-type {
          fill: #fff;
        }
      }
    }
  }
  & .nw-sheet {
    grid-column: 2;
    display: flex;
    flex-direction: column;
    min-width: 0;
    border-top: 1px solid var(--border);
  }
  & .nw-pool {
    display: grid;
    gap: 6px;
    padding: 16px 20px;
    border-bottom: 1px solid var(--border);
    font-variant-numeric: tabular-nums;
    & > div:first-child {
      display: flex;
      justify-content: space-between;
    }
    & span {
      color: var(--muted-foreground);
    }
  }
  & .nw-meter {
    height: 4px;
    border-radius: 2px;
    background: var(--border);
    & i {
      display: block;
      height: 100%;
      border-radius: inherit;
      background: var(--primary);
    }
  }
  & .nw-form {
    --tie-gap: 0;
    display: flex;
    flex: 1;
    flex-direction: column;
    gap: 0;
    margin: 0;
    padding: 12px 20px 0;
    & [data-tie-section] {
      display: grid;
      margin-top: 10px;
      padding-top: 12px;
      border-top: 1px solid var(--border);
      & h3 {
        margin: 0 0 4px;
        font-size: 13px;
        font-weight: 650;
      }
    }
    & [data-slot='field'] {
      display: grid;
      grid-template-columns: 124px minmax(0, 1fr);
      gap: 0 12px;
      align-items: center;
      min-height: 38px;
      & > * {
        grid-column: 2;
      }
      & > [data-slot='field-label'] {
        grid-column: 1;
      }
      & > div:has([role='switch']) {
        grid-column: 1 / -1;
        flex-direction: row-reverse;
        justify-content: space-between;
      }
    }
    & [data-slot='field-label'] {
      font-size: 13px;
      font-weight: 400;
      line-height: 1.3;
      &::after {
        content: none;
      }
    }
    & :is(input:not([type='checkbox']), button[role='combobox']) {
      height: 30px;
      font-size: 13px;
      border-radius: 4px;
      box-shadow: none;
    }
    & [role='group']:has(> [aria-pressed]) {
      flex-wrap: nowrap;
      gap: 0;
    }
    & [role='group'] > [aria-pressed]:not(:first-child) {
      margin-left: -1px;
      border-start-start-radius: 0;
      border-end-start-radius: 0;
    }
    & [role='group'] > [aria-pressed]:not(:last-child) {
      border-start-end-radius: 0;
      border-end-end-radius: 0;
    }
    & [role='group'] > [aria-pressed] {
      flex: 1;
      height: 30px;
      padding: 0 8px;
      border-radius: 4px;
      box-shadow: none;
      font-size: 13px;
      font-weight: 500;
    }
    & [data-slot='field-error'] {
      min-height: 0;
      font-size: 12px;
      line-height: 1.35;
    }
  }
  & footer {
    display: flex;
    align-items: center;
    gap: 8px;
    margin: auto -20px 0;
    padding: 12px 20px;
    border-top: 1px solid var(--border);
    background: var(--background);
    & span {
      flex: 1;
      color: var(--muted-foreground);
    }
    & button {
      height: 32px;
      padding: 0 12px;
      border: 0;
      border-radius: 4px;
      color: var(--primary);
      background: none;
      font: inherit;
      font-weight: 600;
      cursor: pointer;
      &:disabled {
        opacity: 0.45;
        cursor: default;
      }
    }
    & [type='submit'] {
      color: #fff;
      background: var(--primary);
    }
  }
}
@media (min-width: 1160px) {
  .nw {
    grid-template-columns: 48px minmax(0, 1fr) 356px;
    & .nw-rail {
      grid-row: 1;
    }
    & .nw-sheet {
      grid-column: 3;
      border-top: 0;
      border-left: 1px solid var(--border);
    }
  }
}
@media (max-width: 640px) {
  .nw .nw-topology {
    display: none;
  }
  .nw .nw-form [data-slot='field'] {
    grid-template-columns: 92px minmax(0, 1fr);
  }
}
`;export{e as default};