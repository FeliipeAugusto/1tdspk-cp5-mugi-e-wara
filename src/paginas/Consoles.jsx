import React from "react";
function Consoles() {
  return (
    <section className="my-8 p-4 bg-gray-700 rounded-xl">
            <p className="text-2xl font-bold- text-center text-purple-400">NOTÍCIA CONSOLES</p>
      <img src="https://uploads.folhavitoria.com.br/2025/10/playstation-6-e-real-e-pode-ser-lancado-em-2027-afirma-insider.jpg" alt="PS6" className="w-400 h-175 block mx-auto rounded-xl"/>
      <div className="informacoes-destaque">
        <h2 className="text-xl font-bold mb-2 text-purple-500">Sony confirma que produção do PlayStation 6 começará em 2027</h2>
        <p>Após anos de especulações, a Sony anunciou oficialmente que a produção do PlayStation 6 (PS6) está programada para iniciar em meados de 2027, com lançamento previsto para o final de 2027 ou início de 2028. O novo console contará com avanços significativos em gráficos e desempenho, incluindo a implementação de núcleos de radiação para aprimorar o ray tracing e arrays neurais para melhorar a eficiência da aprendizagem de máquina. Essas inovações visam levar os jogos a um nível de realismo e desempenho nunca visto antes. Apesar de ainda estarmos alguns anos longe do lançamento, a notícia reacendeu o entusiasmo dos fãs e desenvolvedores, que já começam a se preparar para a próxima geração de jogos.</p>
        <p className="info-extra text-purple-300">14.10.2025</p>
      </div>
    </section>
  );
}

export default Consoles;
