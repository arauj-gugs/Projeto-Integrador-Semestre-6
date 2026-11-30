export function soDigitosTelefone(raw: string): string {
  const trimmed = raw.trim();
  let digits = trimmed.replace(/\D/g, "");
  if (digits.startsWith("55") && digits.length > 11) {
    digits = digits.slice(2);
  }
  return digits;
}

export function telefoneDigitosValido(digits: string): boolean {
  return /^\d{10,15}$/.test(digits);
}