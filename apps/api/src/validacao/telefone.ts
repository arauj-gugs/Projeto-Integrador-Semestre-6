/** Permite apenas dígitos ASCII 0-9, espaços e máscara comum (+, (), -, .); rejeita letras e Unicode. */
export function telefoneEntradaPermitida(raw: string): boolean {
  const trimmed = raw.trim();
  return /^\+?[0-9\s().-]+$/.test(trimmed);
}

/** Dígitos ASCII apenas (BR): aceita máscara ou +55 na entrada. */
export function normalizarTelefoneBr(raw: string): string {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/[^0-9]/g, "");
  if (
    digits.startsWith("55") &&
    (digits.length === 12 || digits.length === 13)
  ) {
    digits = digits.slice(2);
  }
  return digits;
}

export function telefoneBrValido(digits: string): boolean {
  return /^[0-9]{10,15}$/.test(digits);
}
