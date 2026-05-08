export function parseApiErrorMessage(text) {
  if (!text) return '';
  try {
    const j = JSON.parse(text);
    return j.message || j.error || text;
  } catch {
    return text;
  }
}
