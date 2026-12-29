var e=`.rx-night {
  min-height: 540px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-evenly;
  gap: 24px;
  padding: clamp(20px, 5%, 60px);
  border-radius: 20px;
  font:
    15px/1.5 system-ui,
    sans-serif;
  background: radial-gradient(ellipse at 24% 33%, #233965, #0b1127 68%);
  color: #eeefff;
  & svg {
    flex: 1 1 270px;
    max-width: 430px;
    min-width: 0;
    font:
      15px Georgia,
      serif;
  }
  & text {
    letter-spacing: 0.1em;
  }
  & .rx-console {
    flex: 1 1 270px;
    max-width: 390px;
    min-width: 0;
    overflow-wrap: anywhere;
  }
  & small {
    font: 12px monospace;
    letter-spacing: 0.15em;
    color: #92f7e9;
  }
  & h2 {
    font:
      48px/1.2 Georgia,
      serif;
    margin: 8px 0 24px;
  }
  & .demo-label {
    display: block;
    font-weight: 600;
    margin: 14px 0 6px;
  }
  & input:not([type='radio']) {
    width: 100%;
    padding: 12px;
    background: #090f21;
    border: 1px solid #8492bc;
    border-radius: 8px;
  }
  & .demo-choices {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
  }
  & .demo-choices label {
    display: flex;
    gap: 6px;
    align-items: center;
    cursor: pointer;
  }
  & input {
    accent-color: #76e5d4;
    color-scheme: dark;
  }
  & [role='status']:not(:empty) {
    margin-top: 20px;
    color: #92f7e9;
    font: 14px/1.5 monospace;
  }
  & button {
    cursor: pointer;
    padding: 12px 20px;
    border-radius: 30px;
    font-weight: 700;
    margin: 18px 0 12px;
    background: #92f7e9;
    color: #0b1127;
  }
  & [role='status'] button {
    color: #92f7e9;
    background: none;
    border: 1px solid;
    margin: 10px 0 0;
  }
  & button:disabled {
    opacity: 0.5;
    cursor: default;
  }
  & form p {
    color: #c7cce1;
    font-size: 14px;
  }
  & .demo-error {
    color: #ffb7a6;
  }
}
`;export{e as default};