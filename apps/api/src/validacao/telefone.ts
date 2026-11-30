/** Dígitos apenas (BR): aceita máscara ou +55 na entrada. */
export function normalizarTelefoneBr(raw: string): string {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("55") && digits.length > 11) {
    digits = digits.slice(2);
  }
  return digits;
}

export function telefoneBrValido(digits: string): boolean {
  return /^\d{10,15}$/.test(digits);
}