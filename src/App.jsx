import React from "react";
import { Link } from "react-router-dom";

function Menu() {
  return (
    <header className="bg-[#201f1f] text-white h-20 px-[550px] shadow-md shadow-purple-600 flex justify-between items-center">
      <div className="logo flex items-center gap-2.5">
        <img
          src="https://images.vexels.com/media/users/3/208298/isolated/preview/288f9cd4b6ae6ed6eaa8a4b3a4bfca65-icone-de-joystick-de-jogador.png"
          alt="Logo"
          className="w-11 h-11 object-contain"
        />
        <h1 className="text-[22px] font-semibold">
          SuperNova <span className="text-[#7a2cff]">News</span>
        </h1>
      </div>

      <nav className="flex items-center justify-center">
        <ul className="flex gap-10 list-none">
          <li><Link to="/" className="hover:text-purple-500">Início</Link></li>
          <li><Link to="/pc" className="hover:text-purple-500">PC</Link></li>
          <li><Link to="/consoles" className="hover:text-purple-500">Consoles</Link></li>
          <li><Link to="/mobile" className="hover:text-purple-500">Mobile</Link></li>
          <li><Link to="/cadastro" className="hover:text-purple-500">Cadastrar notícias</Link></li>
        </ul>
      </nav>
    </header>
  );
}
  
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




function Footer() {
  return (
    <footer>
      <p>© 2024 SuperNova News. Todos os direitos reservados.</p>
    </footer>
  );
}

function App() {
  return (
    <div>
      <header>
        <div className="logo">
          <img
          />
        </div>
        <Menu />
      </header>
      <Destaque />
      <PCinicio />
      <Footer />
    </div>
  );
}


export default App;
