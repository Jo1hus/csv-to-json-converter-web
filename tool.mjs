export const sample = { input: 'name,note\nRafi,"Uses CSV, JSON, and Markdown"\nEra,"First line\nSecond line"\n' };
export const extension = 'json';

export function run(input) {
  const rows = [];
  let row = [];
  let field = '';
  let state = 'plain';
  const source = input.replace(/^\uFEFF/, '');
  function endField() { row.push(field); field = ''; state = 'plain'; }
  function endRow() { endField(); rows.push(row); row = []; }
  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    if (state === 'quoted') {
      if (char !== '"') field += char;
      else if (source[index + 1] === '"') { field += '"'; index++; }
      else state = 'closed';
    } else if (char === ',') {
      endField();
    } else if (char === '\n' || char === '\r') {
      endRow();
      if (char === '\r' && source[index + 1] === '\n') index++;
    } else if (state === 'closed') {
      throw new Error('Unexpected character after a quoted field in row ' + (rows.length + 1));
    } else if (char === '"') {
      if (field) throw new Error('Unexpected quote in row ' + (rows.length + 1));
      state = 'quoted';
    } else {
      field += char;
    }
  }
  if (state === 'quoted') throw new Error('Unclosed quoted field.');
  if (field || row.length || state === 'closed') endRow();
  const header = rows.shift();
  if (!header?.length || header.some((name) => !name.trim()) || new Set(header).size !== header.length) {
    throw new Error('Use a header row with unique, nonempty column names.');
  }
  return JSON.stringify(rows.map((values, index) => {
    if (values.length !== header.length) throw new Error('Column count mismatch in row ' + (index + 2));
    return Object.fromEntries(values.map((value, column) => [header[column], value]));
  }), null, 2) + '\n';
}
