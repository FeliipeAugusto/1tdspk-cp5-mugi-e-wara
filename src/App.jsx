import React from 'react';
import Navbar from './components/Navbar';
import './App.css';

function App() {
    return (
    <div>
    <header>
        <div className="logo">
          <img src="https://images.vexels.com/media/users/3/208298/isolated/preview/288f9cd4b6ae6ed6eaa8a4b3a4bfca65-icone-de-joystick-de-jogador.png" alt="Logo SuperNova News" />
          <h1>SuperNova News</h1>
        </div>

        <nav className="menu">
          <ul>
            <li><a href="/">Início</a></li>
            <li><a href="/pc">PC</a></li>
            <li><a href="/consoles">Consoles</a></li>
            <li><a href="/mobile">Mobile</a></li>
            <li><a href="/cadastro">Cadastrar notícias</a></li>
          </ul>
        </nav>
      </header>

      <section className="destaque">
        <img src="imagens/destaque.jpg" alt="Imagem destaque" />
        <div className="destaque-info">
          <span className="tag">destaque</span>
          <h2>titulo noticia</h2>
          <p>texto noticia</p>
          <p className="info-extra">tempo postado</p>
        </div>
      </section>

      <section className="ultimas">
        <h2>últimas notícias</h2>
        <div className="filtos">
          <button className="ativo">todas</button>
          <button>PC</button>
          <button>Consoles</button>
          <button>Mobile</button>
          <button>Cadastrar notícias</button>
        </div>

        <div className="noticias">
          <article className="card pc">
            <img src="imagenspc1.jpg" alt="imagem noticia PC" />
            <div className="card-info">
              <span className="tag">PC</span>
              <h3>titulo noticia PC</h3>
              <p>texto noticia PC</p>
              <p className="info-extra">tempo postado</p>
            </div>
          </article>

          <article className="card console">
            <img src="imagensconsole1.jpg" alt="imagem noticia console" />
            <div className="card-info">
              <span className="tag">Console</span>
              <h3>titulo noticia console</h3>
              <p>texto noticia console</p>
              <p className="info-extra">tempo postado</p>
            </div>
          </article>

          <article className="card mobile">
            <img src="imagensmobile1.jpg" alt="imagem noticia mobile" />
            <div className="card-info">
              <span className="tag">Mobile</span>
              <h3>titulo noticia mobile</h3>
              <p>texto noticia mobile</p>
              <p className="info-extra">tempo postado</p>
            </div>
          </article>
        </div>
      </section>

      <footer>
        <p>© 2024 SuperNova News. All rights reserved.</p>
      </footer>
        </div>
    );
}

    