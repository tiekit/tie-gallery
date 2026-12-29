var e=`.cut-room {
  background: #1c1d23;
  color: #faf7ea;
  border-radius: 18px;
  padding: clamp(22px, 6%, 64px);
  & header,
  & footer {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: space-between;
  }
  & header {
    font: bold 13px monospace;
    letter-spacing: 0.15em;
    color: #e1fd73;
  }
  & h2 {
    font:
      italic 42px/1.05 Georgia,
      serif;
    margin: 14px 0 30px;
  }
  & input {
    padding: 9px 12px;
    border: 1px solid #686974;
    background: #111219;
    border-radius: 6px;
    width: 100%;
    max-width: 340px;
  }
  & .demo-label {
    display: block;
    font: 14px monospace;
    color: #dedee7;
    margin: 18px 0 8px;
  }
  & .demo-error {
    display: block;
    color: #ffac91;
  }
  & p {
    color: #c3c3cc;
    font-size: 14px;
    min-height: 21px;
  }
  & footer {
    padding: 17px 0;
    margin-top: 20px;
    border-top: 1px solid #51535b;
  }
  & strong {
    flex: 1 0 165px;
    font: bold 24px monospace;
  }
  & small {
    font: 14px monospace;
  }
  & button {
    cursor: pointer;
    font-weight: bold;
    border-radius: 7px;
    padding: 11px 16px;
    background: #35363d;
  }
  & button[type='submit'] {
    flex-grow: 1;
    background: #e1fd73;
    color: #151521;
  }
}
.cut-track {
  position: relative;
  margin: 20px 14px;
  overflow: clip;
  overflow-clip-margin: 14px;
  touch-action: none;
  user-select: none;
}
.cut-film {
  display: flex;
  gap: 3px;
  padding-block: 14px;
  background:
    repeating-linear-gradient(90deg, #85858f 0 8px, transparent 8px 15px) left 4px /100% 5px
      repeat-x,
    repeating-linear-gradient(90deg, #85858f 0 8px, transparent 8px 15px) left bottom 4px /100% 5px
      repeat-x,
    #090910;
  & svg {
    min-width: 0;
    flex: 1;
    height: clamp(88px, 14vw, 145px);
  }
}
.cut-window {
  position: absolute;
  inset-block: 0;
  border-block: 4px solid #e1fd73;
  box-shadow: 0 0 0 100vmax #14121cb5;
  clip-path: inset(0 -100vmax);
  pointer-events: none;
}

.cut-grip {
  position: absolute;
  inset-block: 0;
  width: 24px;
  cursor: ew-resize;
  background: #e1fd73;
  color: #151521;
  transform: translateX(-50%);
  border-radius: 6px;
  display: grid;
  place-items: center;
  &::before {
    content: '';
    width: 6px;
    height: 25px;
    border-inline: 2px solid;
  }
  &:focus-visible {
    outline: 3px solid white;
    outline-offset: 2px;
    z-index: 1;
  }
  & span {
    position: absolute;
    bottom: 5px;
    font: bold 12px monospace;
  }
}
`;export{e as default};