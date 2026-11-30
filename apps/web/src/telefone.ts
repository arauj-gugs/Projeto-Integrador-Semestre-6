export function telefoneEntradaPermitida(raw: string): boolean {
  const trimmed = raw.trim();
  return /^\+?[0-9\s().-]+$/.test(trimmed);
}

export function soDigitosTelefone(raw: string): string {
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

export function telefoneDigitosValido(digits: string): boolean {
  return /^[0-9]{10,15}$/.test(digits);
}

export function erroTelefoneEntrada(raw: string): string | null {
  if (!raw.trim()) return "Informe o telefone";
  if (!telefoneEntradaPermitida(raw)) {
    return "Telefone: use apenas dígitos 0–9 e máscara (+, (), -)";
  }
  if (!telefoneDigitosValido(soDigitosTelefone(raw))) {
    return "Telefone: informe entre 10 e 15 dígitos";
  }
  return null;
}

export function telefoneEntradaValida(raw: string): boolean {
  return erroTelefoneEntrada(raw) === null;
}
