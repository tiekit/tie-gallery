var e=`.mf-stage {
  --mf-ink: #173e34;
  --mf-muted: #5b695d;
  --mf-line: #dad8c7;
  --mf-hot: #bb461e;
  --mf-mono: "SFMono-Regular", Consolas, "Liberation Mono", monospace;
  background-color: #e3e3d6;
  background-image: repeating-linear-gradient(135deg, transparent 0 4px, #27432d08 4px 5px);
  container: manifest / inline-size;
  padding: clamp(12px, 3.2%, 38px);
  min-height: 540px;
  font:
    15px/1.35 Arial,
    Helvetica,
    sans-serif;
  color: var(--mf-ink);
  font-variant-numeric: tabular-nums;
}
.mf-paper {
  --mf-pad: clamp(14px, 4cqi, 38px);
  margin: auto;
  max-width: 960px;
  background: #fffdf5;
  border-top: 5px solid var(--mf-ink);
  box-shadow:
    0 2px 4px #25371112,
    0 12px 28px #25371114;
}
.mf-stage :is(h2, h3, p) {
  margin: 0;
}
.mf-title,
.mf-total,
.mf-tools,
.mf-lot,
.mf-step,
.mf-wordmark,
.mf-summary {
  display: flex;
  align-items: center;
}
.mf-title,
.mf-total {
  justify-content: space-between;
  padding: 22px var(--mf-pad);
}
.mf-title {
  background: radial-gradient(ellipse 75% 120% at 90% 0%, #f2ecd15c, transparent);
  border-bottom: 1px solid var(--mf-line);
}
.mf-wordmark,
.mf-stamp,
.mf-columns,
.mf-total span:first-child {
  font: bold 11px/1.35 var(--mf-mono);
  text-transform: uppercase;
  letter-spacing: 0.075em;
}
.mf-wordmark {
  gap: 8px;
}
.mf-wordmark svg {
  width: 34px;
}
.mf-title h2,
.mf-saved h3 {
  font:
    600 clamp(36px, 5.8cqi, 54px)/1.05 Georgia,
    serif;
  letter-spacing: -0.05em;
  margin-top: 8px;
}
.mf-stamp {
  display: grid;
  text-align: right;
  gap: 6px;
}
.mf-stamp i {
  height: 26px;
  width: 108px;
  background: repeating-linear-gradient(
    90deg,
    currentColor 0 2px,
    transparent 2px 4px,
    currentColor 4px 5px,
    transparent 5px 7px,
    currentColor 7px 11px,
    transparent 11px 14px,
    currentColor 14px 15px,
    transparent 15px 18px
  );
}
.mf-tools {
  padding: 12px var(--mf-pad);
  font-size: 14px;
  gap: 18px;
}
.mf-tools p {
  margin-right: auto;
  font-weight: 600;
}
.mf-tools p::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  margin-right: 8px;
  border-radius: 50%;
  background: var(--mf-hot);
}
.mf-tools:has(.mf-fill:disabled) p::before {
  background: #377060;
}
.mf-stage button {
  font:
    bold 14px/1.2 Arial,
    sans-serif;
  cursor: pointer;
}
.mf-stage button:disabled {
  opacity: 0.5;
  cursor: default;
}
.mf-stage button:not(:disabled):active {
  transform: translateY(1px);
}
.mf-stage :is(button, input):focus-visible {
  outline: 3px solid #dc6430;
  outline-offset: 2px;
  z-index: 1;
}
.mf-reset {
  color: var(--mf-muted);
  text-decoration: underline;
  text-underline-offset: 3px;
  padding: 9px 0;
}
.mf-fill,
.mf-total button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 14px;
  border-radius: 5px;
  white-space: nowrap;
}
.mf-fill {
  border: 1px solid var(--mf-ink);
  color: var(--mf-ink);
}
.mf-fill svg {
  width: 18px;
  stroke: currentColor;
  stroke-width: 1.7;
}
.mf-fill:hover:enabled,
.mf-step button:hover:enabled {
  background: #e5ebe0;
}
.mf-row {
  display: grid;
  grid-template-columns: minmax(170px, 1.55fr) 0.78fr 1fr 1.05fr 0.73fr;
  gap: 10px;
  align-items: center;
  text-align: center;
  padding: 11px var(--mf-pad);
  border-top: 1px solid var(--mf-line);
}
.mf-row > [data-tie-type='group'] {
  display: contents;
}
.mf-row:focus-within {
  background: #f3f4e5;
}
.mf-row > :first-child {
  text-align: left;
}
.mf-row > :last-child {
  text-align: right;
}
.mf-columns {
  color: #485a49;
  background: #f0efe4;
  padding-block: 10px;
  letter-spacing: 0.04em;
}
.mf-lot {
  gap: 13px;
}
.mf-lot strong {
  display: block;
  font-size: 16px;
  letter-spacing: -0.025em;
}
.mf-lot span {
  color: var(--mf-muted);
  font-size: 13px;
}
.mf-bag {
  width: 36px;
  flex-shrink: 0;
}
.mf-rate,
.mf-amount,
.mf-count {
  font: 14px var(--mf-mono);
}
.mf-rate small {
  display: none;
}
.mf-rate {
  color: var(--mf-muted);
}
.mf-amount {
  font-weight: bold;
}
.mf-amount[data-empty] {
  color: #73786d;
  font-weight: 400;
}
.mf-count {
  width: fit-content;
  max-width: 100%;
  margin: auto;
}
.mf-step {
  justify-content: center;
  gap: 7px;
}
.mf-step input {
  width: 42px;
  height: 30px;
  appearance: textfield;
  border: 1px solid #b8beaf;
  border-radius: 4px;
  font: bold 15px var(--mf-mono);
  text-align: center;
  background: #fff;
  color: var(--mf-ink);
  padding: 0;
}
.mf-step input::-webkit-inner-spin-button,
.mf-step input::-webkit-outer-spin-button {
  appearance: none;
  margin: 0;
}
.mf-step span {
  color: var(--mf-muted);
  white-space: nowrap;
}
.mf-count[data-kind='order'] .mf-step {
  border: 1px solid #b8beaf;
  border-radius: 5px;
  background: #fff;
  gap: 0;
}
.mf-count[data-kind='order'] input {
  border: 0;
  border-radius: 0;
  width: 36px;
  height: 34px;
}
.mf-step button {
  width: 33px;
  height: 34px;
  font-size: 19px;
  font-weight: 400;
  border-radius: 4px;
}
.mf-gauge {
  margin-top: 6px;
  height: 4px;
  background: #deded0;
}
.mf-gauge div {
  height: 100%;
  background: #347360;
}
.mf-gauge[data-low] div {
  background: #d85925;
}
.mf-error {
  display: block;
  color: #9a3016;
  font:
    bold 12px/1.3 Arial,
    sans-serif;
  margin-top: 5px;
}
.mf-count input[aria-invalid] {
  box-shadow: inset 0 0 0 2px #b63717;
}
.mf-total {
  background: var(--mf-ink);
  color: #fffdf5;
  padding-block: 19px;
  gap: 8px;
}
.mf-total span:first-child {
  color: #e6e7d6;
}
.mf-total strong {
  display: block;
  font-size: 30px;
  letter-spacing: -0.045em;
}
.mf-total button {
  color: #17352b;
  background: #ff9a62;
  min-height: 46px;
  padding-inline: 22px;
  gap: 14px;
  font-size: 15px;
}
.mf-total button:hover:enabled {
  background: #ffb07c;
}
.mf-total button:disabled {
  color: #e7e9dc;
  background: #456357;
  opacity: 1;
}
.mf-total button span:first-child {
  color: inherit;
  font-size: 18px;
}
.mf-saved h3 {
  font-size: 34px;
  padding: 24px var(--mf-pad) 0;
}
.mf-saved p {
  padding: 8px var(--mf-pad) 24px;
  color: var(--mf-muted);
}
.mf-summary {
  padding: 18px var(--mf-pad);
  border-top: 1px dashed #bfc2b4;
  gap: 12px;
}
.mf-summary span:first-child {
  margin-right: auto;
  font-weight: bold;
}
.mf-summary strong {
  min-width: 6em;
  text-align: right;
}
@container manifest (max-width: 640px) {
  .mf-title {
    padding-block: 16px;
  }
  .mf-title h2 {
    font-size: 34px;
  }
  .mf-tools {
    gap: 10px;
    font-size: 12px;
  }
  .mf-tools button,
  .mf-total button {
    font-size: 13px;
  }
  .mf-lot {
    gap: 8px;
  }
  .mf-row {
    grid-template-columns: 1fr auto auto;
    gap: 10px 14px;
    padding-block: 14px;
  }
  .mf-columns {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
  }
  .mf-lot {
    grid-row: 1;
    grid-column: 1 / 3;
  }
  .mf-rate {
    grid-row: 1;
    grid-column: 3;
    text-align: right;
    font-size: 13px;
  }
  .mf-rate small {
    display: inline;
    font-size: 12px;
  }
  .mf-count {
    margin: 0;
  }
  .mf-count::before {
    display: block;
    font: bold 10px/1.3 var(--mf-mono);
    text-transform: uppercase;
    margin-bottom: 6px;
    color: var(--mf-muted);
  }
  .mf-count[data-kind='stock']::before {
    content: 'Stock / target';
  }
  .mf-count[data-kind='order']::before {
    content: 'Order bags';
  }
  .mf-amount {
    margin-top: 18px;
  }
  .mf-total button {
    padding-inline: 12px;
    gap: 6px;
  }
  .mf-total strong {
    font-size: 25px;
  }
  .mf-stamp {
    font-size: 10px;
  }
  .mf-stamp i {
    width: 90px;
  }
  .mf-summary {
    gap: 6px;
    font-size: 13px;
  }
  .mf-summary strong {
    min-width: auto;
  }
}
@container manifest (max-width: 365px) {
  .mf-stamp {
    display: none;
  }
  .mf-fill {
    padding-inline: 8px;
  }
  .mf-fill svg,
  .mf-tools p::before {
    display: none;
  }
  .mf-tools {
    flex-wrap: wrap;
  }
  .mf-tools p {
    width: 100%;
  }
  .mf-reset {
    margin-right: auto;
  }
  .mf-row {
    gap: 9px 4px;
    grid-template-columns: 1fr 1fr;
  }
  .mf-lot {
    grid-column: 1;
  }
  .mf-lot strong {
    font-size: 14px;
  }
  .mf-bag {
    width: 29px;
  }
  .mf-amount,
  .mf-rate {
    grid-column: 2;
  }
  .mf-count[data-kind='order'] {
    margin-left: auto;
  }
  .mf-amount {
    margin: 0;
    font-size: 13px;
  }
  .mf-amount::before {
    content: 'Total ';
    font-size: 11px;
  }
  .mf-total button span {
    display: none;
  }
  .mf-total {
    flex-wrap: wrap;
  }
  .mf-summary {
    flex-wrap: wrap;
  }
}
`;export{e as default};