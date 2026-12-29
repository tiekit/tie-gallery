var e=`.lb-hall {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  flex-wrap: wrap;
  gap: 26px;
  border-radius: 18px;
  background: #ffcc44;
  color: #23261e;
  padding: clamp(20px, 5%, 56px);
  font:
    16px/1.4 Arial,
    sans-serif;
  min-height: 540px;
  & svg {
    width: 80px;
  }
  & h2 {
    font-size: clamp(42px, 6vw, 72px);
    line-height: 0.98;
    letter-spacing: -0.06em;
    margin: 18px 0;
    font-weight: 900;
  }
  & .lb-sign {
    flex: 1 1 190px;
    max-width: 255px;
  }
  & .lb-panel,
  & .lb-ticket {
    flex: 1 1 310px;
    min-width: 0;
    max-width: 440px;
    background: #fffdf0;
    padding: clamp(16px, 4%, 32px);
    border-radius: 9px;
    box-shadow: 0 5px 0 #292c23;
  }
  & .demo-label {
    display: block;
    font-size: 14px;
    font-weight: 700;
    margin-bottom: 6px;
  }
  & .demo-choices {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 5px;
    margin-bottom: 12px;
  }
  & .demo-choices:has(label:nth-child(3)) {
    grid-template-columns: repeat(4, 1fr);
    padding: 6px;
    border-radius: 6px;
    background: #222c2e;
  }
  & label:has(input) {
    position: relative;
    cursor: pointer;
  }
  & input[type='radio'] {
    position: absolute;
    inset: 0;
    opacity: 0;
    height: 100%;
    width: 100%;
    cursor: pointer;
  }
  & label span {
    display: block;
    text-align: center;
    padding: 10px 2px;
    font-weight: bold;
    border-radius: 4px;
    background: #cbd8ce;
  }
  & .demo-choices:where(:has(label:nth-child(3))) span {
    padding: 7px 2px 26px;
    background:
      linear-gradient(#293736 0 0) center bottom 12px / 20px 3px no-repeat,
      #cbd8ce;
    font: bold 18px monospace;
  }
  & .demo-choices label input:checked + span {
    background-color: #ffcc44;
    box-shadow: inset 0 0 0 2px #23261e;
  }
  & input:focus-visible + span {
    outline: 3px solid #0849ff;
    outline-offset: -3px;
  }
  & input:disabled + span {
    opacity: 0.56;
    text-decoration: line-through;
  }
  & input:not([type='radio']) {
    border: 2px solid #797f72;
    width: 100%;
    border-radius: 4px;
    padding: 9px;
  }
  & .demo-error {
    display: block;
    color: #a01b14;
    margin: 6px 0;
    font-weight: bold;
  }
  & button {
    background: #23261e;
    color: white;
    width: 100%;
    font-weight: bold;
    border-radius: 6px;
    padding: 14px;
    cursor: pointer;
  }
  & [role='status'],
  & .lb-ticket p {
    margin: 16px 0;
    font-size: 14px;
  }
  & .lb-ticket {
    font-family: monospace;
    overflow-wrap: anywhere;
  }
  & strong {
    display: block;
    font: bold 92px/1.3 monospace;
    border-bottom: 2px dashed;
  }
}
`;export{e as default};