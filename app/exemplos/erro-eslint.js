import { useState } from "react";

export function ContadorCondicional({ ativo }) {
  if (ativo) {
    const [contador] = useState(0);
    return contador;
  }

  return null;
}
