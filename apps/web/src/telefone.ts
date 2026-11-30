export function telefoneEntradaPermitida(raw: string): boolean {
  const trimmed = raw.trim();
  return /^\+?[\d\s().-]+$/.test(trimmed);
}

export function soDigitosTelefone(raw: string): string {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (
    digits.startsWith("55") &&
    (digits.length === 12 || digits.length === 13)
  ) {
    digits = digits.slice(2);
  }
  return digits;
}

export function telefoneDigitosValido(digits: string): boolean {
  return /^\d{10,15}$/.test(digits);
}

export function telefoneEntradaValida(raw: string): boolean {
  return (
    telefoneEntradaPermitida(raw) &&
    telefoneDigitosValido(soDigitosTelefone(raw))
  );
}
