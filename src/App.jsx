import React from "react";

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
          <li><a href="/" className="hover:text-purple-500">Início</a></li>
          <li><a href="/pc" className="hover:text-purple-500">PC</a></li>
          <li><a href="/consoles" className="hover:text-purple-500">Consoles</a></li>
          <li><a href="/mobile" className="hover:text-purple-500">Mobile</a></li>
          <li><a href="/cadastro" className="hover:text-purple-500">Cadastrar notícias</a></li>
        </ul>
      </nav>
    </header>
  );
}

function Destaque() {
  return (
    <section className="my-8 p-4 bg-gray-700 rounded">
      <p className="text-2xl font-bold- text-center text-purple-400">NOTÍCIA DESTAQUE</p>
      <img src="https://assets.xboxservices.com/assets/c3/ba/c3badfea-655f-4ddb-a037-704e5cf27930.jpg?n=488123_GLP-Page-Hero-1084_1920x1080.jpg" alt="Silksong" className="w-500 h-175"/>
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

function UltimasNoticias() {
  return (
    <section className="ultimas">
      <h2 className="text-lg font-bold mb-2">Últimas notícias</h2>
      <div className="filtros">
      </div>

      <div className="text-2xl font-bold- text-center text-purple-400">
        <Card
          categoria="PC"
          titulo="Baldur's Gate 3 continua dominando premiações e recebe grande atualização"
          texto="Texto notícia PC"
          tempo="Tempo postado"
          imagem="https://images.gog-statics.com/0a805be8cf3d0848483595fb492b2f99d6def432e2fb9ed42c029cb38f9ccfdd.jpg"
        />
        <Card
          categoria="Console"
          titulo="Título notícia Console"
          texto="Texto notícia Console"
          tempo="Tempo postado"
          imagem="imagensconsole1.jpg"
        />
        <Card
          categoria="Mobile"
          titulo="Título notícia Mobile"
          texto="Texto notícia Mobile"
          tempo="Tempo postado"
          imagem="imagensmobile1.jpg"
        />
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
      <UltimasNoticias />
      <Footer />
    </div>
  );
}

export default App;
