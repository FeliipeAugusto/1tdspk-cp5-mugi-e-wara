
import React, {useContext} from "react";
import { Link } from "react-router-dom";
import Cadastro from "./paginas/Cadastro.jsx";
import { NoticiasContext } from "./componentes/NoticiasContext.jsx";  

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


export default function App() {
  const { noticias } = useContext (NoticiasContext);

  return (
    <div className="p-4 text-white">
      <Destaque />
      <h2 className="text-purple-400 text-xl mt-8 mb-4 text-center">
        Notícias Recentes!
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
              <h3 className="text-purple-500 text-lg font-bold">{n.titulo}</h3>
              <p>{n.conteudo}</p>
              <p className="text-sm text-gray-400">{n.data}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}