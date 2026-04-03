export const normalizeString = (str) => String(str || '').toLowerCase().trim();
export const isEmpty = (val) => val === null || val === undefined || String(val).trim() === '';