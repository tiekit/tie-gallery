var e=`.dp {
  color-scheme: dark;
  --background: #0a0a0a;
  --foreground: #ededed;
  --popover: #171717;
  --popover-foreground: #ededed;
  --primary: #ededed;
  --primary-foreground: #0a0a0a;
  --muted: #171717;
  --muted-foreground: #a1a1a1;
  --accent: #262626;
  --accent-foreground: #ededed;
  --destructive: #ff6b6b;
  --border: #2a2a2a;
  --input: #3d3d3d;
  --ring: #52a8ff80;
  --mono: 'Geist Mono', ui-monospace, 'JetBrains Mono', monospace;
  container-type: inline-size;
  overflow: clip;
  border-radius: 12px;
  color: var(--foreground);
  background: var(--background);
  font:
    14px/1.5 'Geist',
    'Inter',
    ui-sans-serif,
    system-ui,
    sans-serif;
  & h2 {
    margin: 0;
    font-size: 26px;
    font-weight: 600;
    line-height: 1.2;
    letter-spacing: -0.035em;
  }
  & p {
    margin: 8px 0 0;
    color: var(--muted-foreground);
  }
  & header strong {
    color: var(--foreground);
    font-weight: 500;
  }
  & .dp-main {
    min-width: 0;
    padding: 32px;
  }
  & .dp-form {
    --tie-gap: 16px;
    margin-top: 24px;
  }
  & [data-tie-section] {
    display: grid;
    gap: 14px;
    margin-bottom: 12px;
    padding: 20px;
    border: 1px solid var(--border);
    border-radius: 10px;
    & > h2 {
      font-size: 15px;
      letter-spacing: -0.01em;
    }
  }
  & :is([data-path='build'], [data-path='output'], [data-path='root']) input,
  & .dp-var input {
    font-family: var(--mono);
    font-size: 13px;
  }
  & [data-slot='field-error'] {
    min-height: 0;
  }
  & [data-slot='field-label']::after {
    content: none;
  }
  & .dp-vars {
    display: grid;
    gap: 10px;
    & > p {
      margin: -8px 0 2px;
    }
  }
  & .dp-var {
    position: relative;
    padding-right: 40px;
    & .dp-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
      gap: 4px 10px;
      align-items: start;
    }
  }
  & .dp-remove {
    position: absolute;
    top: 20px;
    right: 0;
    width: 32px;
    height: 32px;
    padding: 8px;
    border: 0;
    border-radius: 6px;
    color: var(--muted-foreground);
    background: none;
    cursor: pointer;
    &:hover {
      color: var(--foreground);
      background: var(--accent);
    }
    & svg {
      display: block;
      width: 16px;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
    }
  }
  & .dp-add {
    justify-self: start;
    min-height: 34px;
    padding: 0 14px;
    border: 1px solid var(--input);
    border-radius: 6px;
    color: inherit;
    background: none;
    font: inherit;
    font-weight: 500;
    cursor: pointer;
    &:hover {
      background: var(--accent);
    }
  }
  & .dp-submit {
    min-height: 42px;
    padding: 0 24px;
    border: 0;
    border-radius: 8px;
    color: var(--primary-foreground);
    background: var(--primary);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    &:hover {
      background: #fff;
    }
    &:disabled {
      opacity: 0.6;
    }
  }
  & button:focus-visible {
    outline: 2px solid #52a8ff;
    outline-offset: 2px;
  }
  & .dp-side {
    padding: 32px;
    border-top: 1px solid var(--border);
    & h3 {
      margin: 0 0 10px;
      font-size: 14px;
      font-weight: 500;
    }
  }
  & pre {
    margin: 0 0 28px;
    padding: 16px;
    overflow-x: auto;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: #111;
    font: 12.5px/1.65 var(--mono);
  }
  & .dp-done {
    max-width: 560px;
    margin: 0 auto;
    padding: 72px 32px;
    & .dp-url {
      margin-bottom: 24px;
      color: #52a8ff;
      font: 15px var(--mono);
    }
  }
  @container (min-width: 900px) {
    & .dp-body {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 336px;
    }
    & .dp-side {
      border-top: 0;
      border-left: 1px solid var(--border);
    }
  }
  @container (max-width: 480px) {
    & .dp-main,
    & .dp-side {
      padding: 20px 16px;
    }
  }
}
`;export{e as default};