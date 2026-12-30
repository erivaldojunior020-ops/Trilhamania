import { useEffect, useRef, useState } from "react";
import axios from "axios";
import "./Home.css";

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://trilhamania-backend.onrender.com";

export default function Home() {
  const [trilhas, setTrilhas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);
  const [circuitos, setCircuitos] = useState([]);
  const [sobreExpandido, setSobreExpandido] = useState(false);
  const listaTrilhasRef = useRef(null);

function moverTrilhas(direcao) {
  if (listaTrilhasRef.current) {
    listaTrilhasRef.current.scrollBy({
      left: direcao * listaTrilhasRef.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  }
}

  useEffect(() => {
    axios
      .get(`${API_URL}/api/trilhas/`)
      .then((response) => {
        setTrilhas(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log("Erro ao buscar trilhas:", error);
        setErro(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
  axios
    .get(`${API_URL}/api/circuitos/`)
    .then((response) => {
      setCircuitos(response.data);
    })
    .catch((error) => {
      console.log("Erro ao buscar circuitos:", error);
    });
}, []);

  function criarData(data) {
    return new Date(`${data}T00:00:00`);
  }

  function formatarData(data) {
    return criarData(data).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function pegarDia(data) {
    return criarData(data).getDate().toString().padStart(2, "0");
  }

  function pegarMes(data) {
    return criarData(data)
      .toLocaleDateString("pt-BR", {
        month: "short",
      })
      .replace(".", "")
      .toUpperCase();
  }

  function urlImagem(imagem) {
    if (!imagem) {
      return null;
    }

    if (imagem.startsWith("http")) {
      return imagem;
    }

    return `${API_URL}${imagem}`;
  }

  function criarLinkWhatsapp(telefone) {
    if (!telefone) {
      return "#";
    }

    const numero = telefone.replace(/\D/g, "");

    const numeroComPais = numero.startsWith("55")
      ? numero
      : `55${numero}`;

    return `https://wa.me/${numeroComPais}`;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const proximasTrilhas = [...trilhas]
    .filter((trilha) => criarData(trilha.data) >= hoje)
    .sort((a, b) => criarData(a.data) - criarData(b.data));

  return (
    <div className="pagina">
      {/* NAVBAR */}
      <header className="navbar">
        <div className="container navbar-conteudo">
          <div className="logo">
            TRILHA<span>MANIA</span>
          </div>

          <nav>
            <a href="#calendario">Calendário</a>
            <a href="#circuitos-2026">Circuitos 2026</a>
            <a href="#sobre">Sobre</a>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-overlay"></div>

        <div className="container hero-conteudo">
          <p className="hero-destaque">
            CALENDÁRIO OFF-ROAD
          </p>

          <h1>
            Sua próxima aventura
            <span> começa aqui.</span>
          </h1>

          <p className="hero-texto">
            Confira o calendário oficial de trilhas do
            Trilhamania e encontre a próxima aventura perto
            de você.
          </p>

          <a href="#calendario" className="botao-principal">
            Ver próximas trilhas
          </a>
        </div>
      </section>

      {/* CALENDÁRIO */}
      <section className="calendario" id="calendario">
        <div className="container">
          <div className="cabecalho-calendario">
  <div className="titulo-secao">
    <p>AGENDA TRILHAMANIA</p>
    <h2>Próximas Trilhas</h2>
    <span>Confira datas, cidades e informações das próximas aventuras.</span>
  </div>

  <div className="calendario-controles">
    <button
      type="button"
      onClick={() => moverTrilhas(-1)}
      aria-label="Trilhas anteriores"
    >
      ‹
    </button>

    <button
      type="button"
      onClick={() => moverTrilhas(1)}
      aria-label="Próximas trilhas"
    >
      ›
    </button>
  </div>
</div>

          {loading && (
            <div className="mensagem">
              Carregando trilhas...
            </div>
          )}

          {erro && (
            <div className="mensagem erro">
              Não foi possível carregar as trilhas.
            </div>
          )}

          {!loading &&
            !erro &&
            proximasTrilhas.length === 0 && (
              <div className="mensagem">
                <h3>Nenhuma trilha programada</h3>
                <p>
                  Novas datas serão divulgadas em breve.
                </p>
              </div>
            )}

          <div className="lista-trilhas" ref={listaTrilhasRef}>
            {proximasTrilhas.map((trilha) => (
              <article className="card-trilha" key={trilha.id}>
                <div className="data-trilha">
                  <span className="mes">
                    {pegarMes(trilha.data)}
                  </span>

                  <strong>
                    {pegarDia(trilha.data)}
                  </strong>

                  <span className="ano">
                    {criarData(trilha.data).getFullYear()}
                  </span>
                </div>

                <div className="imagem-container">
                  {trilha.imagem ? (
                    <img
                      src={urlImagem(trilha.imagem)}
                      alt={trilha.nome}
                    />
                  ) : (
                    <div className="sem-imagem">
                      🏍️
                    </div>
                  )}
                </div>

                <div className="informacoes-trilha">
                  <span className="badge">TRILHA</span>

                  <h3>{trilha.nome}</h3>

                  <div className="detalhes">
                    <p>
                      <span>📍</span>
                      {trilha.cidade}
                    </p>

                    <p>
                      <span>📅</span>
                      {formatarData(trilha.data)}
                    </p>

                    <p>
                      <span>📞</span>
                      {trilha.telefone_organizador}
                    </p>
                  </div>

                  <a
                    href={criarLinkWhatsapp(
                      trilha.telefone_organizador
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="botao-whatsapp"
                  >
                    Falar com o organizador
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CIRCUITOS 2026 */}
      <section className="secao-circuitos" id="circuitos-2026">
        <div className="container">
          <div className="titulo-secao">
            <p>CALENDÁRIO ESPECIAL</p>

            <h2>Circuitos 2026</h2>

            <span>
              Confira os calendários e circuitos do
              off-road pernambucano.
            </span>
          </div>

          
<div className="galeria-circuitos">
  {circuitos.map((circuito) => (
    <article
      className="card-circuito"
      key={circuito.id}
    >
      <div className="imagem-circuito">
        {circuito.imagem && (
          <a
            href={urlImagem(circuito.imagem)}
            target="_blank"
            rel="noreferrer"
            title="Abrir imagem em tamanho original"
          >
            <img
              src={urlImagem(circuito.imagem)}
              alt={circuito.titulo}
              loading="lazy"
            />
          </a>
        )}
      </div>

      <div className="informacoes-circuito">
        <h3>{circuito.titulo}</h3>

        <p>{circuito.descricao}</p>

        {circuito.imagem && (
          <a
            href={urlImagem(circuito.imagem)}
            target="_blank"
            rel="noreferrer"
            className="botao-circuito"
          >
            Ampliar imagem
          </a>
        )}
      </div>
    </article>
  ))}
</div>

        </div>
      </section>
      
{/* SOBRE */}
<section className="sobre" id="sobre">
  <div className="container sobre-conteudo">
    <p className="sobre-destaque">SOBRE</p>

    <h2>Trilhamania</h2>

    <p>
      O ponto de encontro para quem vive a paixão
      pelas trilhas e aventuras off-road. Acompanhe
      nossa agenda e não perca a próxima trilha.
    </p>

    {sobreExpandido && (
      <div className="sobre-texto-expandido">
        <h3>Nossa história</h3>

        <p>
         O Trilhamania – Aventura Sobre Rodas é um programa de televisão dedicado ao universo da aventura, do esporte off-road, do motociclismo e das atividades sobre rodas, levando ao público histórias, emoções e experiências de quem tem paixão por explorar novos caminhos.

Criado em 2006, em Pernambuco, o Trilhamania nasceu com a missão de divulgar, incentivar e fortalecer o esporte sobre duas e quatro rodas, valorizando os organizadores de eventos, atletas, aventureiros, patrocinadores e as comunidades por onde passa.

Ao longo de sua trajetória, o programa conquistou espaço na televisão e nas plataformas digitais, ampliando sua atuação para todo o Brasil, com conteúdos inéditos sobre trilhas de motocicletas, motocross, rally, quadriciclos, UTVs, mountain bike, turismo de aventura e grandes eventos esportivos e culturais.

Apresentado pelo jornalista, filmmaker e produtor cultural Elinaldo Bezerra, o Trilhamania conta com uma equipe de colaboradores apaixonados pelo universo off-road, que produzem reportagens diretamente das trilhas, proporcionando ao telespectador uma experiência autêntica e emocionante.

Mais do que um programa de televisão, o Trilhamania é uma plataforma de comunicação e valorização do esporte, contribuindo para o desenvolvimento do turismo, a economia local, a preservação ambiental e a promoção da cultura regional.

Com uma trajetória de quase duas décadas, seguimos conectando pessoas, divulgando destinos e transformando aventuras em grandes histórias.

Trilhamania – Aventura Sobre Rodas.

Aperte o cinto, segure firme no guidão e venha viver essa aventura com a gente! É braap!
        </p>
      </div>
    )}

    <button
      className="botao-sobre"
      onClick={() => setSobreExpandido(!sobreExpandido)}
    >
      {sobreExpandido ? "Mostrar menos ↑" : "Ler mais ↓"}
    </button>
  </div>
</section>


      
{/* FOOTER */}
<footer className="footer">
  <div className="container footer-conteudo">

    <div className="footer-logo">
      <img
        src="/images/logo-trilhamania.webp"
        alt="Trilhamania - Aventura Sobre Rodas"
      />
    </div>

    <div className="footer-redes">
      <a
        href="https://www.instagram.com/trilhamania/"
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram do Trilhamania"
        title="Instagram"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="18" cy="6" r="1" className="ponto" />
        </svg>
      </a>

      <a
        href="https://www.youtube.com/@trilhamania"
        target="_blank"
        rel="noreferrer"
        aria-label="Canal do Trilhamania no YouTube"
        title="YouTube"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 12s0-4-1-5-4-1-9-1-8 0-9 1-1 5-1 5 0 4 1 5 4 1 9 1 8 0 9-1 1-5 1-5Z" />
          <path d="m10 9 5 3-5 3z" className="play" />
        </svg>
      </a>
    </div>

  </div>

  <div className="footer-direitos">
    © {new Date().getFullYear()} Trilhamania. Todos os direitos reservados.
  </div>
</footer>

    </div>
  );
}
