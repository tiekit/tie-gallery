var e=`.wt {
  color-scheme: light;
  --background: #fff;
  --foreground: #10201b;
  --popover: #fff;
  --primary: #0b5a43;
  --primary-foreground: #fff;
  --muted: #f3f6f4;
  --muted-foreground: #5a6963;
  --accent: #e8f1ed;
  --accent-foreground: #10201b;
  --destructive: #b42318;
  --border: #dde4e0;
  --input: #c6d0cb;
  --ring: #0b5a4340;
  container-type: inline-size;
  overflow: clip;
  border: 1px solid var(--border);
  border-radius: 14px;
  color: var(--foreground);
  background: var(--background);
  font:
    15px/1.5 'Inter',
    ui-sans-serif,
    system-ui,
    sans-serif;
  & .wt-bar {
    display: flex;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 32px;
    border-bottom: 1px solid var(--border);
    font-size: 14px;
    & strong {
      font-size: 17px;
      letter-spacing: -0.02em;
      color: var(--primary);
    }
    & span {
      color: var(--muted-foreground);
    }
  }
  & h2 {
    margin: 0;
    font-size: 26px;
    font-weight: 650;
    line-height: 1.2;
    letter-spacing: -0.025em;
  }
  & .wt-main {
    min-width: 0;
    padding: 32px;
  }
  & .wt-form {
    --tie-gap: 18px 20px;
    margin-top: 28px;
  }
  & [data-tie-section] {
    display: grid;
    gap: 14px;
    margin-bottom: 28px;
    padding-top: 20px;
    border-top: 1px solid var(--border);
    & > h2 {
      font-size: 16px;
      letter-spacing: -0.01em;
    }
  }
  & [data-slot='field-error'] {
    min-height: 0;
  }
  & [data-slot='field-label']::after {
    content: none;
  }
  & .wt-submit {
    min-height: 44px;
    padding: 0 22px;
    border: 0;
    border-radius: 8px;
    color: var(--primary-foreground);
    background: var(--primary);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
    &:hover {
      background: #084936;
    }
    &:focus-visible {
      outline: 3px solid var(--ring);
      outline-offset: 2px;
    }
    &:disabled {
      opacity: 0.6;
    }
  }
  & .wt-summary {
    padding: 32px;
    background: var(--muted);
  }
  & .wt-total {
    display: grid;
    margin: 0 0 20px;
    font-size: 14px;
    & strong {
      font-size: 32px;
      font-weight: 650;
      line-height: 1.2;
      letter-spacing: -0.03em;
      font-variant-numeric: tabular-nums;
    }
  }
  & dl {
    margin: 0;
    & div {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      padding: 10px 0;
      border-top: 1px solid var(--border);
      font-size: 14px;
    }
    & dt {
      color: var(--muted-foreground);
    }
    & dd {
      margin: 0;
      font-weight: 550;
      text-align: end;
      font-variant-numeric: tabular-nums;
    }
    & [data-short] dd {
      color: var(--destructive);
    }
  }
  & .wt-route {
    display: block;
    width: 100%;
    margin-top: 28px;
    & path {
      stroke: var(--input);
      stroke-width: 2;
    }
    & circle {
      fill: var(--primary);
      stroke: var(--muted);
      stroke-width: 4;
    }
    & text {
      fill: var(--muted-foreground);
      font-size: 12px;
      text-anchor: middle;
    }
  }
  & .wt-receipt {
    max-width: 480px;
    margin: 0 auto;
    padding: 72px 32px;
    & dl {
      margin: 24px 0;
    }
  }
  @container (min-width: 860px) {
    & .wt-body {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 344px;
    }
    & .wt-summary {
      border-left: 1px solid var(--border);
    }
  }
  @container (max-width: 480px) {
    & .wt-bar,
    & .wt-main,
    & .wt-summary {
      padding-inline: 20px;
    }
  }
}
`;export{e as default};