import { urlApi } from "./apiBase";

const JSON_HEADERS = { "content-type": "application/json" };

export async function api<T>(
  path: string,
  init?: RequestInit & { perfil?: "recepcao" | "veterinario" | "tutor" },
): Promise<T> {
  const headers = new Headers(init?.headers);
  if (init?.body && !headers.has("content-type")) {
    headers.set("content-type", "application/json");
  }
  if (init?.perfil) {
    headers.set("x-perfil", init.perfil);
  }
  const res = await fetch(urlApi(path), { ...init, headers });
  const text = await res.text();
  let data: unknown = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      throw Object.assign(new Error(`Resposta invalida em ${path}`), {
        status: res.status,
        body: text.slice(0, 200),
      });
    }
  }
  if (!res.ok) {
    const mensagem = mensagemErroApi(res.status, data);
    throw Object.assign(new Error(mensagem), {
      status: res.status,
      body: data,
    });
  }
  return data as T;
}

function mensagemErroApi(status: number, data: unknown): string {
  if (data && typeof data === "object") {
    if ("mensagem" in data && typeof (data as { mensagem: unknown }).mensagem === "string") {
      return (data as { mensagem: string }).mensagem;
    }
    if ("erros" in data && Array.isArray((data as { erros: unknown }).erros)) {
      const textos = (data as { erros: unknown[] }).erros
        .map((item) => {
          if (!item || typeof item !== "object") return null;
          if ("mensagem" in item && typeof (item as { mensagem: unknown }).mensagem === "string") {
            return (item as { mensagem: string }).mensagem;
          }
          if ("message" in item && typeof (item as { message: unknown }).message === "string") {
            return (item as { message: string }).message;
          }
          return null;
        })
        .filter(Boolean);
      if (textos.length > 0) {
        return textos.join("; ");
      }
    }
    if (Array.isArray(data)) {
      const textos = data
        .map((item) =>
          item &&
          typeof item === "object" &&
          "mensagem" in item &&
          typeof (item as { mensagem: unknown }).mensagem === "string"
            ? (item as { mensagem: string }).mensagem
            : null,
        )
        .filter(Boolean);
      if (textos.length > 0) {
        return textos.join("; ");
      }
    }
  }
  return `HTTP ${status}`;
}

export { JSON_HEADERS };
