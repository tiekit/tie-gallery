var e=`.op-studio {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: clamp(28px, 6%, 80px);
  background: repeating-linear-gradient(0deg, #0001 0 1px, transparent 1px 5px), #d9d6cc;
  padding: clamp(20px, 5%, 65px);
  border-radius: 20px;
  color: #1a2027;
}
.op-print {
  container-type: inline-size;
  flex: 1 1 240px;
  max-width: 370px;
  min-width: 0;
  background: #fff4d5;
  transform: rotate(-3deg);
  box-shadow:
    2px 4px 3px #22170036,
    10px 14px 28px #31210024;
  padding: 4%;
  text-transform: uppercase;
  overflow-wrap: anywhere;
  & strong,
  & b {
    display: block;
    font:
      1000 16cqw/0.93 Arial,
      sans-serif;
    letter-spacing: -0.06em;
  }
  & svg {
    display: block;
    width: 100%;
    margin: 6% 0;
    mix-blend-mode: multiply;
  }
  & b {
    font-size: 8cqw;
    border-top: 1cqw solid;
    padding-top: 4%;
  }
  & span {
    font: bold 4.5cqw/2 monospace;
  }
}
.op-desk {
  flex: 1 1 250px;
  max-width: 360px;
  min-width: 0;
  padding: 24px;
  background: #faf8f1;
  border-radius: 4px;
  & small {
    font: bold 12px monospace;
    letter-spacing: 0.14em;
  }
  & h2 {
    font:
      bold 34px/1.2 Georgia,
      serif;
    margin: 6px 0 18px;
  }
  & form,
  & .demo-field {
    display: grid;
    gap: 6px;
    grid-template-columns: minmax(0, 1fr);
  }
  & form {
    gap: 14px;
  }
  & .demo-label {
    font-size: 13px;
    font-weight: 700;
  }
  & input:not([type='radio']) {
    border-bottom: 1px solid;
    padding: 5px 0;
    width: 100%;
  }
  & .demo-choices {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    font-size: 14px;
  }
  & label {
    display: flex;
    align-items: center;
    gap: 5px;
  }
  & button[type='submit'] {
    padding: 11px;
    background: #202530;
    color: white;
    font-weight: bold;
  }
  & button:enabled {
    cursor: pointer;
  }
  & button:disabled {
    opacity: 0.55;
  }
  & .demo-error {
    color: #ac2222;
    font-size: 14px;
  }
  & p {
    font: 13px monospace;
  }
}
.op-proof button {
  display: flex;
  width: 100%;
  text-align: left;
  border-top: 1px dashed #918575;
  padding: 7px 0;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  overflow-wrap: anywhere;
  & span {
    flex: none;
  }
  &:enabled span {
    text-decoration: underline;
  }
}
`;export{e as default};