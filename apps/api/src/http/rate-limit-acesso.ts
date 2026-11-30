const buckets = new Map<string, { count: number; since: number }>();

const LIMITE = 10;
const JANELA_MS = 60_000;

/** true = permitido; false = excedeu (429). */
export function rateLimitTutorAcesso(chave: string): boolean {
  const now = Date.now();
  const atual = buckets.get(chave);
  if (!atual || now - atual.since > JANELA_MS) {
    buckets.set(chave, { count: 1, since: now });
    return true;
  }
  if (atual.count >= LIMITE) return false;
  atual.count += 1;
  return true;
}

export function resetRateLimitTutorAcesso(): void {
  buckets.clear();
}
