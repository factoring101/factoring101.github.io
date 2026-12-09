// Rough reading time for a markdown body.
export function minutes(body = '') {
  const words = body.replace(/[#>*|`\-_\[\]()]/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}
export const pad = (n) => String(n).padStart(2, '0');
