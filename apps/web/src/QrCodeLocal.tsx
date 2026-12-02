import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrCodeLocal({ texto, tamanho = 160 }: { texto: string; tamanho?: number }) {
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    let cancelado = false;
    void QRCode.toDataURL(texto, { width: tamanho, margin: 1 }).then((url) => {
      if (!cancelado) setSrc(url);
    });
    return () => {
      cancelado = true;
    };
  }, [texto, tamanho]);

  if (!src) {
    return <p className="muted">Gerando QR…</p>;
  }
  return (
    <img
      src={src}
      alt="QR code do link do tutor"
      width={tamanho}
      height={tamanho}
    />
  );
}