var e=`.grid-stage {
  --rule: #e6e8ef;
  --blue: #414bd5;
  --soft: #f6f7fb;
  --secondary-text: #626b80;
  --pad: clamp(16px, 2vw, 26px);
  container: records / inline-size;
  width: 100%;
  max-width: 1160px;
  margin: auto;
  color: #1b2031;
  background: white;
  border: 1px solid #d8dbe6;
  border-radius: 17px;
  box-shadow:
    0 2px 3px #1e2c5310,
    0 10px 24px -15px #1e2c5326;
  font: 14px/1.45 var(--font-sans, system-ui, sans-serif);
  font-variant-numeric: tabular-nums;
}

.grid-stage * {
  box-sizing: border-box;
}
.grid-stage :is(button, select, input) {
  font: inherit;
  color: inherit;
}
.grid-stage button {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  background: none;
  border: 0;
  font-weight: 550;
}
.grid-stage :is(button, .grid-search) svg {
  width: 17px;
  height: 17px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.7;
  stroke-linecap: round;
  stroke-linejoin: round;
}
.grid-stage button:disabled {
  cursor: default;
  opacity: 0.4;
}
.grid-head,
.grid-foot,
.grid-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 22px var(--pad);
}
.grid-head h2 {
  margin: 0;
  font-size: 24px;
  letter-spacing: -0.045em;
  font-weight: 650;
}
.grid-emblem {
  width: 36px;
  height: 36px;
}
.grid-count,
.grid-disclosure span {
  color: var(--blue);
  background: #eef0ff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 6px;
  font-weight: 650;
}
.grid-stage .grid-copy,
.grid-stage .grid-disclosure,
.grid-field :is(input, select),
.grid-search,
.grid-link input {
  background: white;
  font-size: 13px;
  border: 1px solid #d9dce6;
  border-radius: 8px;
  box-shadow: 0 1px 2px #1b20310a;
  padding: 0 11px;
  min-width: 0;
  height: 36px;
}
.grid-stage .grid-copy {
  margin-left: auto;
  color: var(--blue);
}
.grid-stage :is(.grid-copy, .grid-disclosure):hover,
.grid-stage .grid-disclosure[aria-expanded='true'] {
  background: #f4f5ff;
  border-color: #c4c9fc;
  color: var(--blue);
}
.grid-link {
  padding-top: 0;
}
.grid-link input {
  flex: 1;
}
.grid-filters {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: center;
  padding: 0 var(--pad);
  column-gap: 12px;
  font-size: 13px;
}
.grid-filters [data-tie-field='filters.status'] {
  grid-area: 1/1/2/8;
}
.grid-filters [data-tie-field='filters.q'] {
  grid-area: 1/8/2/13;
  padding-right: 100px;
}
.grid-stage .grid-disclosure {
  grid-area: 1/8/2/13;
  justify-self: end;
}
.grid-filters:has(.grid-disclosure span) [data-tie-field='filters.q'] {
  padding-right: 132px;
}
.grid-compact-label,
.grid-error:empty,
.grid-field[data-path='filters.status'] select {
  display: none;
}
.grid-table caption,
.grid-field:is([data-path='filters.q'], [data-path='filters.status']) > label {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
}
.grid-status-tabs {
  display: flex;
  gap: clamp(13px, 2.2cqw, 28px);
}
.grid-status-tabs button {
  height: 60px;
  color: var(--secondary-text);
  position: relative;
  white-space: nowrap;
}
.grid-status-tabs button:hover,
.grid-status-tabs button[aria-pressed='true'] {
  color: var(--blue);
}
.grid-status-tabs button[aria-pressed='true']::after {
  content: '';
  position: absolute;
  inset: auto 0 -1px;
  height: 3px;
  background: currentColor;
  border-radius: 3px;
}
.grid-head {
  padding-bottom: 11px;
}
.grid-field :is(input, select) {
  width: 100%;
}
.grid-field select {
  cursor: pointer;
}
.grid-field > label,
.grid-tags > label {
  display: block;
  color: var(--secondary-text);
  font-size: 12px;
  margin-bottom: 5px;
  font-weight: 550;
}
.grid-search {
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--secondary-text);
}
.grid-stage .grid-field .grid-search input {
  background: transparent;
  height: 100%;
  border: none;
  box-shadow: none;
  padding: 0;
  color: #1b2031;
}
.grid-search input::placeholder {
  color: #73798c;
}
.grid-search:focus-within {
  outline: 2px solid var(--blue);
}
.grid-stage .grid-search input:focus-visible {
  outline: none;
  box-shadow: none;
}
.grid-stage[data-expanded='no']
  .grid-filters
  :is(
    [data-tie-field]:not([data-tie-field='filters.q'], [data-tie-field='filters.status']),
    .grid-reset
  ) {
  display: none;
}
.grid-filters
  > :where([data-tie-field]:not([data-tie-field='filters.q'], [data-tie-field='filters.status'])) {
  grid-column: span 3;
  margin-top: 14px;
}
.grid-filters > :is([data-tie-field^='sort.'], [data-tie-field='page.size']) {
  grid-column: span 4;
}
.grid-filters > [data-tie-field='filters.tags'] {
  grid-column: 1/10;
  margin: 14px 0 18px;
}
.grid-tags,
.grid-tag-list {
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
}
.grid-tags > label {
  margin: 0;
}
.grid-tags-label span {
  font-weight: 400;
}
.grid-tag-chip {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 5px;
}
.grid-tag-chip input {
  margin: 0;
  accent-color: var(--blue);
  width: 15px;
  height: 15px;
}
.grid-tag-chip.is-on,
.grid-stage .grid-reset,
.grid-empty button {
  color: var(--blue);
}
.grid-stage .grid-reset {
  grid-column: 10/-1;
  justify-self: end;
  min-height: 36px;
}
.grid-stage :is(.grid-reset, .grid-empty button):hover {
  text-decoration: underline;
}
.grid-table {
  width: 100%;
  border-spacing: 0;
  text-align: left;
  font-size: 13px;
}
.grid-table :is(th, td) {
  padding: 13px 9px;
  border-top: 1px solid var(--rule);
  vertical-align: middle;
}
.grid-table tr > :where(:first-child) {
  padding-left: var(--pad);
}
.grid-table tr > :where(:last-child) {
  padding-right: var(--pad);
}
.grid-table thead th {
  background: var(--soft);
  color: var(--secondary-text);
  font-size: 12px;
  padding-block: 0;
  height: 40px;
  font-weight: 600;
}
.grid-table thead button {
  height: 40px;
  gap: 4px;
}
.grid-table thead button svg {
  width: 14px;
  height: 14px;
  opacity: 0.65;
}
.grid-table thead [aria-sort] button,
.grid-table thead button:hover {
  color: var(--blue);
}
.grid-table thead [aria-sort] svg {
  opacity: 1;
}
.grid-table tbody tr:hover {
  background: #fafbff;
}
.grid-table tbody th {
  font-weight: 400;
  width: 34%;
}
.grid-project,
.grid-owner,
.grid-score,
.grid-status,
.grid-row-tags,
.grid-pager {
  display: flex;
  align-items: center;
  gap: 8px;
}
.grid-project {
  gap: 12px;
}
.grid-project svg {
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 9px;
  background: color-mix(in srgb, currentColor 10%, white);
  padding: 6px;
}
.grid-project strong {
  font-size: 14px;
  font-weight: 600;
  letter-spacing: -0.015em;
}
.grid-project span {
  display: block;
  color: var(--secondary-text);
  font-size: 12px;
  margin-top: 2px;
}
.grid-owner {
  white-space: nowrap;
}
.grid-owner span {
  background: #e1e7fd;
  color: #354a9c;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  font-weight: 600;
  font-size: 10px;
}
.grid-owner [data-owner='M'],
.grid-owner [data-owner='N'] {
  background: #f3dff7;
  color: #7d378b;
}
.grid-owner [data-owner='L'],
.grid-owner [data-owner='I'] {
  background: #fce6cf;
  color: #8c4e0f;
}
.grid-owner [data-owner='T'],
.grid-owner [data-owner='S'] {
  background: #d5f3ee;
  color: #076453;
}
.grid-status {
  font-size: 12px;
  font-weight: 550;
  width: max-content;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 20px;
}
.grid-status::before {
  content: '';
  width: 6px;
  height: 6px;
  background: currentColor;
  border-radius: 50%;
}
.grid-status--open {
  background: #e4f8f0;
  color: #087653;
}
.grid-status--review {
  background: #eeecfe;
  color: #6543bd;
}
.grid-status--paused {
  background: #fff2d7;
  color: #995600;
}
.grid-status--archived {
  background: #edf0f6;
  color: #555e72;
}
.grid-row-tags {
  gap: 4px;
  flex-wrap: wrap;
}
.grid-row-tags span {
  background: #f4f5f8;
  padding: 3px 6px;
  border-radius: 5px;
  color: #505969;
  font-size: 11.5px;
}
.grid-score {
  font-weight: 550;
}
.grid-meter {
  display: block;
  background: #e4e7f7;
  border-radius: 2px;
  height: 14px;
  width: 48px;
  mask-image: repeating-linear-gradient(90deg, black 0 3px, transparent 3px 5px);
}
.grid-meter i {
  display: block;
  height: 100%;
  background: #6069eb;
}
.grid-table time {
  color: #50596b;
  white-space: nowrap;
}
.grid-table .grid-empty {
  text-align: center;
  padding: 70px 0;
}
.grid-empty strong {
  display: block;
  font-size: 16px;
  margin-bottom: 7px;
}
.grid-foot {
  justify-content: space-between;
  border-top: 1px solid var(--rule);
  padding-block: 16px;
  font-size: 13px;
  color: var(--secondary-text);
  flex-wrap: wrap;
}
.grid-foot p {
  margin: 0;
}
.grid-foot strong {
  color: #30394c;
  font-weight: 550;
}
.grid-pager {
  gap: 4px;
}
.grid-pager button {
  width: 32px;
  height: 32px;
  border-radius: 7px;
}
.grid-pager button:enabled:hover {
  background: #eef0ff;
  color: var(--blue);
}
.grid-pager button[aria-current] {
  background: var(--blue);
  color: white;
}
@container records (max-width: 900px) {
  .grid-table .grid-meter {
    display: none;
  }
  .grid-table tbody th {
    width: 30%;
  }
  .grid-owner span {
    display: none;
  }
}
@container records (max-width: 770px) {
  .grid-filters [data-tie-field='filters.q'],
  .grid-stage .grid-disclosure {
    grid-area: 1/1/2/-1;
  }
  .grid-filters [data-tie-field='filters.status'] {
    grid-area: 2/1/3/-1;
  }
  .grid-status-tabs {
    gap: 18px;
  }
  .grid-status-tabs button {
    height: 50px;
  }
  .grid-filters
    > [data-tie-field]:not(
      [data-tie-field='filters.q'],
      [data-tie-field='filters.status'],
      [data-tie-field='filters.tags']
    ) {
    grid-column: span 6;
  }
  .grid-tags {
    gap: 4px;
  }
}
@container records (600px < width <= 770px) {
  .grid-table :is(th, td) {
    padding-inline: 5px;
  }
  .grid-table tr > :first-child {
    padding-left: var(--pad);
  }
  .grid-table tr > :last-child {
    padding-right: var(--pad);
  }
  .grid-project {
    gap: 6px;
  }
  .grid-project svg {
    width: 27px;
    height: 27px;
    padding: 4px;
  }
}
@container records (max-width: 600px) {
  .grid-head {
    padding-block: 16px;
    gap: 7px;
  }
  .grid-head h2 {
    font-size: 20px;
  }
  .grid-emblem {
    width: 29px;
    height: 29px;
  }
  .grid-stage .grid-copy {
    font-size: 12px;
    padding: 0 8px;
  }
  .grid-stage .grid-copy svg {
    width: 14px;
  }
  .grid-filters {
    gap: 8px;
    padding-bottom: 14px;
  }
  .grid-filters [data-tie-field='filters.q'],
  .grid-filters:has(.grid-disclosure span) [data-tie-field='filters.q'] {
    grid-area: 1/1/2/-1;
    padding: 0;
  }
  .grid-filters [data-tie-field='filters.status'] {
    grid-area: 2/1/3/13;
    padding-right: 133px;
  }
  .grid-stage .grid-disclosure {
    grid-area: 2/1/3/-1;
  }
  .grid-field[data-path='filters.status'] select {
    display: block;
  }
  .grid-status-tabs {
    display: none;
  }
  .grid-filters > [data-tie-field='filters.tags'] {
    grid-column: 1/-1;
    margin-bottom: 0;
  }
  .grid-stage .grid-reset {
    grid-column: 1/-1;
    justify-self: start;
  }
  .grid-tag-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
  }
  .grid-stage .grid-field :is(select, input),
  .grid-search,
  .grid-stage .grid-disclosure {
    height: 40px;
  }
  .grid-stage .grid-field :is(select, input) {
    padding-inline: 5px;
  }
  .grid-table thead {
    position: absolute;
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    overflow: hidden;
  }
  .grid-table thead button {
    display: none;
  }
  .grid-compact-label {
    display: inline;
  }
  .grid-table,
  .grid-table tbody {
    display: block;
  }
  .grid-table tbody tr {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 5px 8px;
    padding: 14px var(--pad);
    border-top: 1px solid var(--rule);
  }
  .grid-table tbody tr > :is(th, td) {
    padding: 0;
    border: 0;
    width: auto;
  }
  .grid-table tbody th {
    grid-column: 1/-1;
  }
  .grid-table tbody td:nth-child(2) {
    grid-area: 2/2;
  }
  .grid-table tbody td:nth-child(3) {
    grid-area: 2/1;
    margin-left: 44px;
  }
  .grid-table tbody td:nth-child(4) {
    display: block;
    grid-area: 3/1;
    margin-left: 44px;
  }
  .grid-table tbody td:nth-child(5) {
    grid-area: 3/2;
  }
  .grid-table tbody td:nth-child(6) {
    grid-area: 4/1;
    margin-left: 44px;
  }
  .grid-table tbody td:nth-child(6) time {
    font-size: 12px;
    color: var(--secondary-text);
  }
  .grid-table tbody td:nth-child(6) time:before {
    content: 'Updated ';
  }
  .grid-table tbody td:nth-child(2),
  .grid-table tbody td:nth-child(5) {
    justify-self: end;
  }
  .grid-table tbody td.grid-empty {
    grid-column: 1/-1;
    padding: 30px 0;
  }
  .grid-project {
    align-items: flex-start;
    gap: 10px;
  }
  .grid-table .grid-meter {
    display: block;
  }
  .grid-score {
    font-size: 12px;
  }
  .grid-foot {
    justify-content: center;
  }
  .grid-pager {
    flex-wrap: wrap;
    justify-content: center;
  }
  .grid-pager:has(:nth-child(8)) button:not(:first-child, :last-child, [aria-current]) {
    display: none;
  }
}
@container records (max-width: 350px) {
  .grid-emblem,
  .grid-copy svg {
    display: none;
  }
}
`;export{e as default};