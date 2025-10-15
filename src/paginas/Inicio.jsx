import React, { useContext } from "react";
import { NoticiasContext } from "../context/NoticiasContext";

function Destaque() {
  return (
    <section className="my-8 p-4 bg-gray-700 rounded-xl">
      <p className="text-2xl font-bold text-center text-purple-400">NOTÍCIA DESTAQUE</p>
      <img
        src="https://assets.xboxservices.com/assets/c3/ba/c3badfea-655f-4ddb-a037-704e5cf27930.jpg?n=488123_GLP-Page-Hero-1084_1920x1080.jpg"
        alt="Silksong"
        className="w-full h-auto block mx-auto rounded-xl"
      />
      <div className="informacoes-destaque">
        <h2 className="text-xl font-bold mb-2 text-purple-500">
          HOLLOW KNIGHT: SILKSONG — MAIS DE 500.000 JOGADORES SIMULTÂNEOS
        </h2>
        <p>
          Lançado em 4 de setembro de 2025, Hollow Knight: Silksong chegou com força total.
        </p>
        <p className="info-extra text-purple-300">11/10/2025</p>
      </div>
    </section>
  );
}

export default function Inicio() {
  const { noticias } = useContext(NoticiasContext);

  return (
    <div className="p-4 text-white">
      <Destaque />

      <h2 className="text-purple-400 text-xl mt-8 mb-4 text-center">
        Últimas Notícias Cadastradas
      </h2>

      <div className="grid gap-4">
        {noticias.length === 0 ? (
          <p className="text-gray-400 text-center">
            Nenhuma notícia cadastrada ainda.
          </p>
        ) : (
          noticias.map((n, i) => (
            <div key={i} className="bg-gray-800 p-4 rounded">
              <img src={n.imagem} alt={n.titulo} className="rounded mb-2 w-full h-auto" />
              <h3 className="text-purple-300 text-lg font-bold">{n.titulo}</h3>
              <p>{n.conteudo}</p>
              <p className="text-sm text-gray-400">{n.data}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


