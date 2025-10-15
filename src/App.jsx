
import React from "react";
import { Link } from "react-router-dom";


function Destaque() {
  return (
    <section className="my-8 p-4 bg-gray-700 rounded">
      <p className="text-2xl font-bold- text-center text-purple-400">NOTÍCIA DESTAQUE</p>
      <img src="https://assets.xboxservices.com/assets/c3/ba/c3badfea-655f-4ddb-a037-704e5cf27930.jpg?n=488123_GLP-Page-Hero-1084_1920x1080.jpg" alt="Silksong" className="w-400 h-175 block mx-auto"/>
      <div className="informacoes-destaque">
        <h2 className="text-xl font-bold mb-2 text-purple-500">HOLLOW KNGHT: SILKSONG, O NOVO JOGO DA TEAM CHERRY BATE MAIS DE 500.000,00 USUÁRIOS JOGANDO AO MESMO TEMPO NA STEAM</h2>
        <p>Lançado em 4 de setembro de 2025, após seis anos de desenvolvimento, Hollow Knight: Silksong chegou com força total. O aguardado título da Team Cherry registrou mais de 500 mil jogadores simultâneos apenas na Steam, tornando-se um dos maiores lançamentos independentes da história da plataforma.</p>
        <p className="info-extra text-purple-300">11/10/2025</p>
      </div>
    </section>
  );
}

function Card({ categoria, titulo, texto, tempo, imagem }) {
  return (
    <article className={`card ${categoria.toLowerCase()}`}>
      <img src={imagem} alt={`Imagem notícia ${categoria}`} />
      <div className="bg-gray-800 p-4 rounded mb-4">
        <span className="tag">{categoria}</span>
        <h3 className="font-bold">{titulo}</h3>
        <p>{texto}</p>
        <p className="info-extra">{tempo}</p>
      </div>
    </article>
  );
}



function PCinicio() {
  return (
    <section className="my-8 p-4 bg-gray-700 rounded">
            <p className="text-2xl font-bold- text-center text-purple-400">NOTÍCIA PC</p>
      <img src="https://image.api.playstation.com/vulcan/ap/rnd/202308/1519/95cce955dc59d04e2ea5ab624a823ace14e9c5f7e24dfb8f.png" alt="Baldurs Gate III" className="w-400 h-175 block mx-auto"/>
      <div className="informacoes-destaque">
        <h2 className="text-xl font-bold mb-2 text-purple-500">BALDUR'S GATE 3 RECEBE ATUALIZAÇÃO COM CROSSPLAY E NOVAS SUBCLASSES</h2>
        <p>A atualização final de Baldur’s Gate 3, conhecida como Patch 8, foi lançada em 15 de abril de 2025. Esta atualização introduziu o tão aguardado recurso de crossplay, permitindo que jogadores de PC, Mac, Xbox e PlayStation 5 joguem juntos em sessões multiplayer. Além disso, foram adicionadas 12 novas subclasses.</p>
        <p className="info-extra text-purple-300">15/04/2025</p>
      </div>
    </section>
  );
}



export default function App() {
  return (
    <div>
      <Destaque />
      <PCinicio />
    </div>
  );
}