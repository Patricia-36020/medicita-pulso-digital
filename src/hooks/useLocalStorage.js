import { useEffect, useState } from "react";
import { leer, guardar } from "../services/storage";

// Hook que guarda automáticamente un estado en LocalStorage
export default function useLocalStorage(clave, valorInicial) {
  const [valor, setValor] = useState(() =>
    leer(clave, typeof valorInicial === "function" ? valorInicial() : valorInicial)
  );

  useEffect(() => {
    guardar(clave, valor);
  }, [clave, valor]);

  return [valor, setValor];
}
