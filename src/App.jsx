import React from "react";

function Menu() {
  return (
    <nav className="bg-black h-20 flex items-center justify-center">
      <ul className="gap-8 list-none">
        <li><a href="/" className="hover:text-purple">Início</a></li>
        <li><a href="/pc" className="hover:text-purple-500">PC</a></li>
        <li><a href="/consoles" className="hover:text-purple-500">Consoles</a></li>
        <li><a href="/mobile" className="hover:text-purple-500">Mobile</a></li>
        <li><a href="/cadastro" className="hover:text-purple-500">Cadastrar notícias</a></li>
      </ul>
    </nav>
  );
}

function Destaque() {
  return (
    <section className="destaque">
      <img src="imagens/destaque.jpg" alt="Imagem destaque" />
      <div className="informacoes-destaque">
        <span className="tag">destaque</span>
        <h2>Título notícia</h2>
        <p>Texto notícia</p>
        <p className="info-extra">Tempo postado</p>
      </div>
    </section>
  );
}

function Card({ categoria, titulo, texto, tempo, imagem }) {
  return (
    <article className={`card ${categoria.toLowerCase()}`}>
      <img src={imagem} alt={`Imagem notícia ${categoria}`} />
      <div className="informacoes-card">
        <span className="tag">{categoria}</span>
        <h3>{titulo}</h3>
        <p>{texto}</p>
        <p className="info-extra">{tempo}</p>
      </div>
    </article>
  );
}

function UltimasNoticias() {
  return (
    <section className="ultimas">
      <h2>Últimas notícias</h2>
      <div className="filtros">
        <button className="ativo">Todas</button>
        <button>PC</button>
        <button>Consoles</button>
        <button>Mobile</button>
        <button>Cadastrar notícias</button>
      </div>

      <div className="noticias">
        <Card
          categoria="PC"
          titulo="Título notícia PC"
          texto="Texto notícia PC"
          tempo="Tempo postado"
          imagem="imagenspc1.jpg"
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
            src="https://images.vexels.com/media/users/3/208298/isolated/preview/288f9cd4b6ae6ed6eaa8a4b3a4bfca65-icone-de-joystick-de-jogador.png"
            alt="Logo SuperNova News"
          />
          <h1>SuperNova News</h1>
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
