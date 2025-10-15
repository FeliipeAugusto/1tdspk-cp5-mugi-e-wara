import React from "react";

export default function Inicio({ noticias }) {
  return (
    <div className="p-6">
      <section className="my-8 p-4 bg-gray-700 rounded">
        <p className="text-2xl font-bold text-center text-purple-400">
          NOTÍCIA DESTAQUE
        </p>
        <img
          src="https://assets.xboxservices.com/assets/c3/ba/c3badfea-655f-4ddb-a037-704e5cf27930.jpg"
          alt="Silksong"
          className="w-full h-64 object-cover rounded mt-4"
        />
        <div className="mt-4">
          <h2 className="text-xl font-bold mb-2 text-purple-500">
            HOLLOW KNIGHT: SILKSONG SUPERA 500 MIL JOGADORES
          </h2>
          <p>
            Lançado em 4 de setembro de 2025, após seis anos de
            desenvolvimento, o jogo bateu recordes na Steam.
          </p>
          <p className="text-purple-300 mt-2">11/10/2025</p>
        </div>
      </section>


      <section className="mt-8">
        <h2 className="text-xl text-purple-400 mb-4 text-center">
          Notícias enviadas pelos usuários
        </h2>
        {noticias.length === 0 ? (
          <p className="text-center text-gray-400">
            Nenhuma notícia cadastrada ainda.
          </p>
        ) : (
          noticias.map((noticia, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 rounded mb-4 max-w-3xl mx-auto"
            >
              {noticia.imagem && (
                <img
                  src={noticia.imagem}
                  alt={noticia.titulo}
                  className="w-full h-64 object-cover rounded mb-3"
                />
              )}
              <h3 className="text-lg font-bold text-purple-300">
                {noticia.titulo}
              </h3>
              <p>{noticia.conteudo}</p>
            </div>
          ))
        )}
      </section>
    </div>
  );
}


