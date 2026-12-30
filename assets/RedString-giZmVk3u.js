var e=`.rs-board {
  --wall: #14514f;
  --card: #fff8e8;
  --ink: #1c2b2a;
  --string: #ff4b33;
  --brass: #ffc94d;
  container-type: inline-size;
  padding: clamp(18px, 3%, 36px);
  border-radius: 18px;
  color: var(--ink);
  background: var(--wall) radial-gradient(#ffffff12 1px, transparent 1.5px) 0 0 / 14px 14px;
  font:
    14px/1.35 'Trebuchet MS',
    'Gill Sans',
    sans-serif;
  & * {
    box-sizing: border-box;
  }
  & .rs-head {
    display: flex;
    flex-wrap: wrap;
    align-items: end;
    justify-content: space-between;
    gap: 8px 32px;
    margin-bottom: 24px;
    color: var(--card);
    & h2 {
      margin: 0;
      font:
        700 clamp(28px, 4.4cqi, 46px) / 1 Rockwell,
        'Roboto Slab',
        Georgia,
        serif;
      letter-spacing: -0.02em;
    }
    & p {
      max-width: 40ch;
      margin: 0;
      font-size: 15px;
    }
  }
  & .rs-wall {
    position: relative;
  }
  & .rs-form {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
    margin: 0;
  }
  & .rs-guests,
  & .rs-notes {
    display: flex;
    flex-direction: column;
    gap: 14px;
    min-width: 0;
  }
  & .rs-guest,
  & .rs-note {
    position: relative;
    background: var(--card);
    box-shadow: 0 3px 0 #0b3433;
  }
  & .rs-guest {
    display: grid;
    grid-template-columns: 64px minmax(0, 1fr);
    gap: 10px;
    align-items: center;
    padding: 7px 26px 7px 7px;
    & .rs-label {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
    & input {
      width: 100%;
      min-width: 0;
      padding: 3px 0;
      border: 0;
      border-bottom: 1.5px dashed #1c2b2a55;
      border-radius: 0;
      color: inherit;
      background: none;
      font: inherit;
      font-size: 15px;
      font-weight: 700;
    }
  }
  & .rs-portrait {
    display: block;
    width: 100%;
  }
  & .rs-alibi {
    display: block;
    margin-top: 5px;
    color: #b3261a;
    font-size: 13px;
    font-weight: 700;
    &[data-cleared] {
      color: #1d6b4c;
    }
  }
  & .rs-note {
    display: grid;
    grid-template-columns: 1.15fr 0.8fr 1.2fr 1.25fr;
    gap: 8px 10px;
    padding: 12px 40px 12px 26px;
  }
  & .rs-note > div,
  & [data-tie-field] {
    display: contents;
  }
  & .rs-note [data-field='vouch'] {
    grid-column: 1 / -1;
    & select {
      width: calc(50% - 5px);
    }
  }
  & .rs-label {
    display: block;
    margin-bottom: 2px;
    font-size: 12px;
    color: #4d5c59;
  }
  & select {
    width: 100%;
    height: 32px;
    padding: 0 4px;
    border: 1.5px solid #1c2b2a40;
    border-radius: 4px;
    color: inherit;
    background: #fff;
    font: inherit;
    font-weight: 700;
    &[aria-invalid='true'] {
      border-color: #b3261a;
      background: #ffe9e3;
    }
  }
  & .rs-error {
    margin: 4px 0 0;
    color: #b3261a;
    font-size: 13px;
    font-weight: 700;
  }
  & .rs-remove {
    position: absolute;
    top: 0;
    right: 0;
    width: 28px;
    height: 28px;
    border: 0;
    color: #4d5c59;
    background: none;
    font: 20px/1 sans-serif;
    cursor: pointer;
    &:disabled {
      opacity: 0.3;
      cursor: default;
    }
  }
  & .rs-add {
    align-self: start;
    min-height: 40px;
    padding: 0 16px;
    border: 1.5px dashed #fff8e8aa;
    border-radius: 4px;
    color: var(--card);
    background: #14514f;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
    &:hover {
      background: #0f403f;
    }
  }
  & .rs-full {
    margin: 0;
    color: var(--card);
  }
  & .rs-pin {
    position: absolute;
    top: 14px;
    left: -2px;
    width: 18px;
    height: 18px;
    pointer-events: none;
  }
  & .rs-pin-vouch {
    top: auto;
    bottom: 18px;
  }
  & .rs-pin-out {
    top: auto;
    right: -2px;
    bottom: 18px;
    left: auto;
  }
  & .rs-hotel {
    align-self: start;
    padding: 14px;
    border-radius: 4px;
    background: #dcebe1;
    box-shadow: 0 3px 0 #0b3433;
    & h3 {
      margin: 0 0 8px;
      font:
        700 18px/1 Rockwell,
        'Roboto Slab',
        Georgia,
        serif;
    }
  }
  & .rs-floor {
    display: grid;
    gap: 6px;
    & + .rs-floor {
      margin-top: 12px;
    }
  }
  & .rs-floor-name {
    font-size: 13px;
  }
  & .rs-room {
    display: grid;
    grid-template-columns: 34px minmax(0, 1fr);
    align-content: start;
    column-gap: 8px;
    min-height: 58px;
    padding: 8px 8px 8px 22px;
    background: #fff;
    & svg {
      grid-row: span 3;
      width: 34px;
      fill: none;
      stroke: #14514f;
      stroke-width: 1.6;
      stroke-linejoin: round;
    }
    & em {
      font-size: 12px;
      font-style: normal;
    }
    & ul {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      margin: 3px 0 0;
      padding: 0;
      list-style: none;
    }
    & li {
      padding: 1px 6px;
      border-radius: 3px;
      font-size: 12px;
      font-weight: 700;
    }
  }
  & [data-room='library'] {
    background: var(--brass);
  }
  & [data-field='culprit'] {
    min-width: 0;
    padding: 14px;
    background: var(--card);
    box-shadow: 0 3px 0 #0b3433;
    & > .rs-label {
      margin-bottom: 10px;
      color: inherit;
      font:
        700 18px/1 Rockwell,
        'Roboto Slab',
        Georgia,
        serif;
    }
  }
  & .rs-lineup {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    & label {
      position: relative;
      width: 92px;
      padding: 5px;
      border: 2px solid transparent;
      background: #fff;
      font-size: 13px;
      font-weight: 700;
      cursor: pointer;
    }
    & input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: inherit;
    }
    & label:has(:checked) {
      border-color: var(--string);
    }
    & label:has(:focus-visible) {
      outline: 3px solid #14514f;
      outline-offset: 2px;
    }
    & label:has(:disabled) {
      color: #5a6663;
      cursor: not-allowed;
      & svg {
        filter: grayscale(1);
        opacity: 0.45;
      }
    }
  }
  & .rs-close,
  & .rs-verdict button {
    min-height: 52px;
    padding: 0 26px;
    border: 0;
    border-radius: 4px;
    color: #1c2b2a;
    background: var(--brass);
    box-shadow: 0 3px 0 #0b3433;
    font: inherit;
    font-size: 17px;
    font-weight: 700;
    cursor: pointer;
  }
  & :is(input, select, button):focus-visible {
    outline: 3px solid var(--brass);
    outline-offset: 2px;
  }
  & :is(select, .rs-guest input):focus-visible {
    outline-color: #14514f;
  }
  & .rs-strings {
    display: none;
  }
  & .rs-verdict {
    display: grid;
    grid-template-columns: minmax(120px, 240px) minmax(0, 1fr);
    gap: 28px;
    align-items: center;
    max-width: 680px;
    margin: 40px auto;
    padding: 20px;
    background: var(--card);
    box-shadow: 0 4px 0 #0b3433;
    transform: rotate(-1deg);
    & h3 {
      margin: 0;
      font:
        700 clamp(30px, 5cqi, 48px) / 1 Rockwell,
        'Roboto Slab',
        Georgia,
        serif;
    }
    & p {
      margin: 12px 0 20px;
      font-size: 17px;
    }
  }
  @container (min-width: 860px) {
    & .rs-form {
      grid-template-columns: 196px minmax(0, 1fr) 218px;
      gap: 28px 56px;
    }
    & .rs-guests {
      grid-area: 1 / 1;
    }
    & .rs-notes {
      grid-area: 1 / 2;
    }
    & .rs-hotel {
      grid-area: 1 / 3;
    }
    & [data-field='culprit'] {
      grid-area: 2 / 1 / auto / 3;
    }
    & .rs-close {
      grid-area: 2 / 3;
      align-self: end;
    }
    & .rs-strings {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      overflow: visible;
      pointer-events: none;
      & path {
        fill: none;
        stroke: var(--string);
        stroke-width: 2.4;
        stroke-linecap: round;
        filter: drop-shadow(0 2px 1px #0005);
      }
      & circle {
        fill: var(--string);
        stroke: #fff8e8;
        stroke-width: 1.2;
      }
      & [data-kind='vouch'] {
        & path {
          stroke: var(--brass);
        }
        & circle {
          fill: var(--brass);
          stroke: #1c2b2a;
        }
      }
      & [data-frayed] path {
        stroke-dasharray: 3 8;
      }
      & g {
        transition: opacity 0.15s;
      }
      &[data-focus] g:not([data-lit]) {
        opacity: 0.2;
      }
    }
  }
  @container (max-width: 480px) {
    & .rs-note {
      grid-template-columns: repeat(2, minmax(0, 1fr));
      padding-left: 14px;
    }
    & .rs-note [data-field='vouch'] select {
      width: 100%;
    }
    & .rs-verdict {
      grid-template-columns: minmax(0, 1fr);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    & .rs-strings g {
      transition: none;
    }
  }
}
`;export{e as default};