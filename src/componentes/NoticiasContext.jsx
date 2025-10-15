import { createContext, useState, useEffect } from "react";

export const NoticiasContext = createContext();

export function NoticiasProvider({ children }) {
  const [noticias, setNoticias] = useState(() => {
    const salvas = localStorage.getItem("noticias");
    return salvas ? JSON.parse(salvas) : [];
  });

  useEffect(() => {
    localStorage.setItem("noticias", JSON.stringify(noticias));
  }, [noticias]);

  const adicionarNoticia = (nova) => {
    setNoticias((prev) => [nova, ...prev]);
  };

  return (
    <NoticiasContext.Provider value={{ noticias, adicionarNoticia }}>
      {children}
    </NoticiasContext.Provider>
  );
}
