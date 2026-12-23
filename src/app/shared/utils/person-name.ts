export function fullName(nombres?: string | null, apellidos?: string | null): string {
  return [nombres, apellidos]
    .map(part => String(part ?? '').trim())
    .filter(Boolean)
    .join(' ')
    .replace(/\s+/g, ' ');
}
