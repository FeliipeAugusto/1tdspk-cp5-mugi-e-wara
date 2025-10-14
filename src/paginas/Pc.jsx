import React from "react";
function PC() {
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

export default PC;
