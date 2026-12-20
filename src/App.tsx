import {useEffect, useState} from 'react';
import {AutoCarousel} from './components/AutoCarousel';
import {BeforeAfterSlider} from './components/BeforeAfterSlider';
import {CartDrawer} from './components/CartDrawer';
import {LegalModal} from './components/LegalModal';
import {SafeImg} from './components/SafeImg';
import {SalePopup} from './components/SalePopup';
import {UpsellModal} from './components/UpsellModal';
import {WhoTabs} from './components/WhoTabs';
import {
  BONUSES,
  BOOK_TYPES,
  CHAT_THREADS,
  COLLECTIONS,
  FACES,
  FAQS,
  formatBRL,
  type LegalDocKey,
  type OfferId,
  OFFERS,
  PATTERN_PREVIEWS,
  REVIEW_PHRASES,
  TICKER_ITEMS,
  VERIFIED_REVIEWS,
} from './data/catalog';
import animafeltOfferImg from './assets/images/animafelt_offer.webp';
import whatisPoster from './assets/images/whatis_poster.webp';

const OFFER_KEY = 'fp_offer_deadline';
const OFFER_DURATION_MS = 30 * 60 * 1000;

function readOfferDeadline(): number {
  try {
    const dl = Number.parseInt(window.localStorage.getItem(OFFER_KEY) ?? '', 10);
    if (dl && !Number.isNaN(dl) && dl > Date.now() && dl - Date.now() <= OFFER_DURATION_MS) {
      return dl;
    }
    const next = Date.now() + OFFER_DURATION_MS;
    window.localStorage.setItem(OFFER_KEY, String(next));
    return next;
  } catch {
    return Date.now() + OFFER_DURATION_MS;
  }
}

const pad2 = (n: number) => (n < 10 ? `0${n}` : String(n));

export default function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [upsellOpen, setUpsellOpen] = useState(false);
  const [selectedOfferId, setSelectedOfferId] = useState<OfferId>('complete');
  const [legalDoc, setLegalDoc] = useState<LegalDocKey | null>(null);
  const [viewers, setViewers] = useState(22);
  const [clock, setClock] = useState({h: '00', m: '30', s: '00'});
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [phraseVisible, setPhraseVisible] = useState(true);

  useEffect(() => {
    setViewers(18 + Math.floor(Math.random() * 12));
    const id = window.setInterval(() => {
      setViewers((prev) => {
        let next = prev + (Math.random() < 0.5 ? -1 : 1);
        if (Math.random() < 0.25) next += Math.random() < 0.5 ? -2 : 2;
        return Math.max(12, Math.min(34, next));
      });
    }, 3500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let deadline = readOfferDeadline();
    const tick = () => {
      const x = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
      setClock({
        h: pad2(Math.floor(x / 3600)),
        m: pad2(Math.floor((x % 3600) / 60)),
        s: pad2(x % 60),
      });
      if (x === 0) {
        deadline = Date.now() + OFFER_DURATION_MS;
        try {
          window.localStorage.setItem(OFFER_KEY, String(deadline));
        } catch {
          // ignore storage errors
        }
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    let swapTimer: number | null = null;
    const id = window.setInterval(() => {
      setPhraseVisible(false);
      swapTimer = window.setTimeout(() => {
        setPhraseIdx((i) => (i + 1) % REVIEW_PHRASES.length);
        setPhraseVisible(true);
      }, 350);
    }, 2600);
    return () => {
      window.clearInterval(id);
      if (swapTimer !== null) window.clearTimeout(swapTimer);
    };
  }, []);

  const openCheckout = (offerId: OfferId = 'complete') => {
    if (offerId === 'essential') {
      setUpsellOpen(true);
      return;
    }
    setSelectedOfferId(offerId);
    setCartOpen(true);
  };

  const acceptUpsell = () => {
    setUpsellOpen(false);
  };

  const declineUpsell = () => {
    setUpsellOpen(false);
  };

  return (
    <>
      <div className="announce">
        🧸 <b>Mais de 300 moldes imprimíveis</b> · Acesso imediato
      </div>

      <section className="hero">
        <div className="in">
          <span className="eyebrow-pill">Imprima · Recorte · Costure · Venda</span>
          <h1>
            Faça lindos livros sensoriais em casa. <em>Venda por R$ 55 a R$ 70 cada.</em>
          </h1>
          <p className="intro">
            <span className="brandline">AnimaFelt™ — A Biblioteca de Livros Sensoriais</span>{' '}
            entrega para você <b>mais de 300 moldes de feltro imprimíveis em tamanho real</b>,{' '}
            <b>10 planos de livros prontos para montar</b>, um{' '}
            <b>curso em vídeo passo a passo de 6 livros completos</b> e o{' '}
            <b>sistema de vendas</b> para transformar isso em encomendas. Todas as peças são
            numeradas e cada página vem com guia de montagem —{' '}
            <b>sem máquina de costura, sem experiência</b>. Imprima hoje e faça sua primeira página
            neste fim de semana.
          </p>

          <div className="sp">
            <div className="faces">
              <SafeImg src={FACES.f5} alt="Mariana" fetchPriority="high" fallbackLabel="M" />
              <SafeImg src={FACES.f13} alt="Priscila" fetchPriority="high" fallbackLabel="P" />
              <SafeImg src={FACES.f11} alt="Denise" fetchPriority="high" fallbackLabel="D" />
              <SafeImg src={FACES.f9} alt="Karen" fetchPriority="high" fallbackLabel="K" />
            </div>
            <div className="txt">
              <span className="stars">★★★★★</span> <b>4,9/5</b>
              <br />
              Amado por <b>3.100+ mulheres</b> no mundo todo
            </div>
          </div>

          <BeforeAfterSlider />

          <div className="hero-cta-wrap">
            <a href="#offer" className="cta">
              Ver tudo o que você recebe →
              <span className="sm">ACESSO IMEDIATO · PAGAMENTO ÚNICO</span>
            </a>
          </div>

          <div>
            <span className="viewers">
              <span className="live" />
              <b>{viewers}</b> pessoas estão vendo esta página agora
            </span>
          </div>
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="tk">
          {TICKER_ITEMS.map((item) => (
            <span key={`a-${item}`}>{item}</span>
          ))}
          {TICKER_ITEMS.map((item) => (
            <span key={`b-${item}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="sec" id="pain">
        <div className="in">
          <div className="sh">
            <div className="eye">Seja sincera…</div>
            <h2>Isso parece familiar para você?</h2>
          </div>
          <div className="painlist">
            <div className="prow">
              <div className="pbadge bg-[#f3eefa]">
                <svg viewBox="0 0 24 24" stroke="#9B86C4">
                  <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
                  <line x1="10.5" y1="5" x2="13.5" y2="5" />
                </svg>
              </div>
              <div className="tx">
                <h4>Seis horas no Pinterest, nenhum livro pronto</h4>
                <p>
                  47 ideias salvas, três listas de materiais que se contradizem — e ainda nada
                  terminado.
                </p>
              </div>
            </div>
            <div className="prow">
              <div className="pbadge bg-[#fdeef0]">
                <svg viewBox="0 0 24 24" stroke="#C9606E">
                  <path d="M6 3h9l3 3v15H6z" />
                  <path d="M9 10h6M9 14h4" />
                </svg>
              </div>
              <div className="tx">
                <h4>O molde de 3 páginas sem medidas</h4>
                <p>
                  Você pagou caro em um PDF, teve que adivinhar cada tamanho e o velcro nunca
                  encaixava.
                </p>
              </div>
            </div>
            <div className="prow">
              <div className="pbadge bg-[#fbf3dc]">
                <svg viewBox="0 0 24 24" stroke="#C99A2E">
                  <ellipse cx="12" cy="6.5" rx="7" ry="3" />
                  <path d="M5 6.5V12c0 1.7 3.1 3 7 3s7-1.3 7-3V6.5M5 12v5.5c0 1.7 3.1 3 7 3s7-1.3 7-3V12" />
                </svg>
              </div>
              <div className="tx">
                <h4>R$ 200 gastos nos materiais errados</h4>
                <p>
                  Feltro errado, enchimento errado, botões que não cabiam. Tutoriais &quot;grátis&quot;
                  saem mais caros que um método de verdade.
                </p>
              </div>
            </div>
            <div className="prow">
              <div className="pbadge bg-[#eef4ec]">
                <svg viewBox="0 0 24 24" stroke="#6E9468">
                  <rect x="3" y="5" width="18" height="12" rx="2" />
                  <path d="M8 21h8M12 17v4" />
                </svg>
              </div>
              <div className="tx">
                <h4>Seu pequeno grudado nas telas</h4>
                <p>Você quer algo real para as mãozinhas dele — não mais um aplicativo.</p>
              </div>
            </div>
            <div className="prow">
              <div className="pbadge bg-[#f7ece9]">
                <svg viewBox="0 0 24 24" stroke="#C9606E">
                  <path d="M4 4h7.5l8 8-7.5 7.5-8-8z" />
                  <circle cx="8" cy="8" r="1.5" />
                </svg>
              </div>
              <div className="tx">
                <h4>Um hobby criativo que nunca dá retorno</h4>
                <p>Você já ama fazer artesanato. Só não sabe o que vende nem onde oferecer.</p>
              </div>
            </div>
          </div>
          <div className="quieter">
            <span />
            <em>Existe um jeito mais simples.</em>
            <span />
          </div>
        </div>
      </section>

      <section className="sec sec-paper" id="why">
        <div className="in">
          <div className="sh">
            <div className="eye">Por que livros sensoriais de feltro, por que agora</div>
            <h2>
              O brinquedo sem telas que acerta <em>quatro pontos</em> de uma só vez.
            </h2>
            <p className="sh-sub">
              Pais, avós, professoras e terapeutas procuram por esses livros todos os dias. Veja por
              que eles nunca saem de moda.
            </p>
          </div>
          <div className="benefits">
            <div className="bcard">
              <div className="bbadge bg-[#eef4ec]">
                <svg viewBox="0 0 24 24" stroke="#6E9468">
                  <path d="M12 3l1.9 5.6 5.6 1.9-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9z" />
                </svg>
              </div>
              <h4>Brincadeira sem telas que prende a atenção</h4>
              <div className="stitch" />
              <p>
                Botões, zíperes, cadarços e velcro em cada página. As mãozinhas ficam entretidas por
                20 a 30 minutos seguidos — no carro, na igreja ou na sala de espera.
              </p>
            </div>
            <div className="bcard">
              <div className="bbadge bg-[#f3eefa]">
                <svg viewBox="0 0 24 24" stroke="#9B86C4">
                  <circle cx="12" cy="12" r="8" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <h4>Desenvolve habilidades reais</h4>
              <div className="stitch" />
              <p>
                Coordenação motora fina, contagem, cores, letras e tarefas do dia a dia como abotoar
                um casaco. É por isso que terapeutas ocupacionais e escolas Montessori usam.
              </p>
            </div>
            <div className="bcard">
              <div className="bbadge bg-[#fbf3dc]">
                <svg viewBox="0 0 24 24" stroke="#C99A2E">
                  <rect x="6.5" y="4" width="11" height="16" rx="1.5" />
                  <path d="M9.5 8.5v7M12 8.5v7M14.5 8.5v7" />
                </svg>
              </div>
              <h4>Barato para começar</h4>
              <div className="stitch" />
              <p>
                Folhas de feltro, linha, agulha e alguns botões. A maioria das mulheres gasta menos
                de R$ 50 no primeiro livro — sem precisar de máquina de costura.
              </p>
            </div>
            <div className="bcard">
              <div className="bbadge bg-[#fdeef0]">
                <svg viewBox="0 0 24 24" stroke="#C9606E">
                  <path d="M4 4h7.5l8 8-7.5 7.5-8-8z" />
                  <circle cx="8" cy="8" r="1.5" />
                </svg>
              </div>
              <h4>Perfeito para presentear — e muito vendável</h4>
              <div className="stitch" />
              <p>
                Chás de bebê, primeiros aniversários, batizados, salas de aula. Livros sensoriais
                artesanais são vendidos de R$ 150 a R$ 350 cada, e as clientes sempre voltam.
              </p>
            </div>
          </div>
          <div className="bclose">
            Mãozinhas ocupadas + um livro feito por você = o presente que ninguém mais leva.
          </div>
        </div>
      </section>

      <section className="sec" id="who">
        <div className="in">
          <div className="sh">
            <div className="eye">Quem adquire o kit</div>
            <h2>
              Três tipos de criadoras. <em>Qual é você?</em>
            </h2>
            <p className="sh-sub-sm">
              Você não precisa se considerar artesã. Escolha a opção que mais combina com você.
            </p>
          </div>
          <WhoTabs />
        </div>
      </section>

      <section className="sec sec-paper" id="how">
        <div className="in">
          <div className="sh">
            <span className="tchip">✂ Simples como 1, 2, 3</span>
            <h2>
              Da sua impressora para um <em>livro pronto</em> em um fim de semana.
            </h2>
          </div>
          <div className="tsteps">
            <div className="tstep">
              <span className="tnum">1</span>
              <div className="tico">
                <svg viewBox="0 0 24 24">
                  <path d="M7 8V3h10v5" />
                  <rect x="3" y="8" width="18" height="8" rx="2" />
                  <rect x="7" y="13" width="10" height="8" rx="1" />
                </svg>
              </div>
              <h4>Imprima</h4>
              <p>
                Baixe na hora após o pagamento. Escolha um dos mais de 300 moldes e imprima em
                tamanho real em qualquer impressora caseira.
              </p>
            </div>
            <span className="tdots" aria-hidden="true">
              · ·
            </span>
            <div className="tstep">
              <span className="tnum">2</span>
              <div className="tico">
                <svg viewBox="0 0 24 24">
                  <path d="M12 20.5s-7.5-4.6-7.5-10A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 2.9c0 5.4-7.5 10-7.5 10z" />
                </svg>
              </div>
              <h4>Monte</h4>
              <p>
                Recorte as peças numeradas e junte tudo na ordem. O curso em vídeo mostra cada etapa
                de perto, mesmo que você nunca tenha costurado.
              </p>
            </div>
            <span className="tdots" aria-hidden="true">
              · ·
            </span>
            <div className="tstep">
              <span className="tnum">3</span>
              <div className="tico">
                <svg viewBox="0 0 24 24">
                  <path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z" />
                  <path d="M3.5 7.5 12 12l8.5-4.5M12 12v9" />
                </svg>
              </div>
              <h4>Presenteie ou venda</h4>
              <p>
                Entregue para o seu pequeno, embrulhe de presente ou anuncie com o sistema de vendas.
                Sua primeira encomenda pode chegar ainda esta semana.
              </p>
            </div>
          </div>
          <div className="ctarow">
            <a href="#offer" className="tcta">
              Escolher meu plano <span>→</span>
            </a>
          </div>
        </div>
      </section>

      <section className="sec" id="whatis">
        <div className="in">
          <div className="whatis-title">
            <h2>O que tem dentro do AnimaFelt™</h2>
            <div className="underline-gold" />
          </div>
          <div className="whatis">
            <video
              className="whatvideo"
              src="https://i.imgur.com/14MMJWp.mp4"
              poster={whatisPoster}
              controls
              playsInline
              preload="auto"
              aria-label="Vídeo mostrando o que vem dentro do AnimaFelt™"
            >
              Seu navegador não suporta reprodução de vídeo.
            </video>
            <div className="checklist">
              <div className="ci">
                <span className="ck">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <p>
                  <b>Mais de 300 moldes imprimíveis em feltro</b>: 200 páginas sensoriais novas em
                  10 coleções, além do banco com 100 silhuetas.
                </p>
              </div>
              <div className="ci">
                <span className="ck">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <p>
                  <b>Peças em tamanho real + guia de montagem</b> para cada página, todas numeradas,
                  com foto do resultado final e lista de materiais.
                </p>
              </div>
              <div className="ci">
                <span className="ck">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <p>
                  <b>Curso em vídeo passo a passo</b>: mais de 40 aulas e 6 livros completos (Circo,
                  Pedagógico, Fundo do Mar, Maleta Médica, Foguete e Bolsa Fofa).
                </p>
              </div>
              <div className="ci">
                <span className="ck">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <p>
                  <b>10 Planos de Livros Prontos + Kit Capa &amp; Encadernação</b>: imprima um
                  plano, faça 8 páginas, encaderne e tenha um livro completo para vender.
                </p>
              </div>
              <div className="ci">
                <span className="ck">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <p>
                  <b>Sistema de vendas</b>: o que fazer, como precificar e onde encontrar suas
                  primeiras compradoras.
                </p>
              </div>
              <div className="ci">
                <span className="ck">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12.5l4.5 4.5L19 7" />
                  </svg>
                </span>
                <p>
                  <b>Uso comercial + acesso vitalício</b>: venda cada livro que fizer. Novos moldes
                  adicionados gratuitamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec dark" id="vault">
        <div className="in">
          <div className="sh vault-title">
            <div className="eye">✦ A Biblioteca ✦</div>
            <h2>
              Não são 300 arquivos soltos. É uma estante inteira de livros <em>já planejados</em>.
            </h2>
            <div className="vault-underline" />
            <p className="vsub">
              Organizados em <b>10 coleções</b> e <b>3 níveis</b>, para você sempre saber qual livro
              fazer a seguir — para cada idade e cada cliente.
            </p>
          </div>
          <div className="vault-cards">
            {COLLECTIONS.map((coll) => (
              <div className="vcard" key={coll.title}>
                <SafeImg src={coll.img} alt={coll.title} fallbackLabel={coll.title} />
                <h4>{coll.title}</h4>
              </div>
            ))}
          </div>
          <div className="vlevels">
            <span className="vlbl">Toda coleção vem em 3 níveis:</span>
            <span className="lcs">
              <span className="lc">Iniciante</span>
              <span className="lc">Fácil</span>
              <span className="lc">Intermediário</span>
            </span>
          </div>
          <div className="vpeek-h">✦ Uma espiada por dentro ✦</div>
          <AutoCarousel className="pvscroll">
            {PATTERN_PREVIEWS.map((pat) => (
              <div className="pvcard" key={pat.title}>
                <SafeImg
                  src={pat.img}
                  alt={`Molde ${pat.title}`}
                  loading="eager"
                  fallbackLabel={pat.title}
                />
                <div className="pl">
                  <span>{pat.title}</span>
                  <span className={`pvbadge ${pat.cls}`}>{pat.level}</span>
                </div>
              </div>
            ))}
          </AutoCarousel>
        </div>
      </section>

      <section className="sec" id="types">
        <div className="in">
          <div className="sh">
            <div className="eye">O que você vai aprender a vender</div>
            <h2>
              5 tipos de livros. <em>Cada um com seus próprios compradores.</em>
            </h2>
          </div>
          <div className="types">
            {BOOK_TYPES.map((type) => (
              <div className="type" key={type.title}>
                <SafeImg src={type.img} alt={type.title} fallbackLabel={type.title} />
                <div className="tb">
                  <span className="tg">{type.tag}</span>
                  <h4>{type.title}</h4>
                  <p>{type.desc}</p>
                  <div className="pr">{type.price}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="disc">
            As faixas de preço são referências médias de venda online para livros sensoriais de
            feltro artesanais. Seus preços variam conforme tamanho, acabamento e público; o sistema
            de vendas ajuda você a definir os seus.
          </p>
          <div className="ctarow">
            <a href="#offer" className="cta">
              Ver ofertas a partir de {formatBRL(OFFERS.essential.price)}
              <span className="sm">GARANTIA DE REEMBOLSO DE 14 DIAS</span>
            </a>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" id="bonuses">
        <div className="in">
          <div className="sh">
            <span className="bpill">🎁 Peça hoje e leve grátis</span>
            <h2 className="mt-[18px]">
              4 bônus exclusivos, <em>R$ 415 em valor</em>, inclusos no seu pedido.
            </h2>
            <p className="sh-sub-sm">
              Disponíveis apenas para quem pedir hoje. Esses bônus não ficarão inclusos para sempre.
            </p>
          </div>

          {BONUSES.map((bonus) => (
            <div className={`bonus${bonus.rev ? ' rev' : ''}`} key={bonus.ribbon}>
              <div className="bimg">
                <span className="bribbon">{bonus.ribbon}</span>
                <SafeImg src={bonus.img} alt={bonus.alt} fallbackLabel={bonus.ribbon} />
              </div>
              <div className="btext">
                <div className="beyebrow">{bonus.eyebrow}</div>
                <h3>
                  {bonus.titlePrefix}
                  <em>{bonus.titleEm}</em>
                  {bonus.titleSuffix}
                </h3>
                <span className="btag">{bonus.tag}</span>
                <p>{bonus.desc}</p>
                <div className="bval">
                  <span className="incfree">✓ Incluso grátis</span>
                  <s>{bonus.value}</s>
                  <span className="ft">Grátis hoje</span>
                </div>
              </div>
            </div>
          ))}

          <div className="alsohead">
            <div className="eye">✦ Além disso, mais 2 presentes ✦</div>
          </div>
          <div className="alsogrid">
            <div className="alsocard">
              <div className="agtop">
                <span className="ai">🎓</span>
                <div className="an">
                  <b>Certificado do Programa</b>
                  <span>Mostre às clientes que você é capacitada</span>
                </div>
                <div className="af">
                  GRÁTIS<s>R$ 68</s>
                </div>
              </div>
            </div>
            <div className="alsocard">
              <div className="agtop">
                <span className="ai">♾️</span>
                <div className="an">
                  <b>Atualizações Vitalícias</b>
                  <span>Novos moldes adicionados grátis para sempre</span>
                </div>
                <div className="af">
                  GRÁTIS<s>R$ 102</s>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="testimonials">
        <div className="in">
          <div className="sh">
            <div className="eye">💬 Criadoras reais, livros reais</div>
            <h2>
              Elas testaram. E <em>amaram</em>.
            </h2>
            <p className="sh-sub">
              Mensagens de mulheres que nunca tinham feito um livro sensorial antes.
            </p>
          </div>
          <div className="chatgrid">
            {CHAT_THREADS.map((chat) => (
              <div className="chatcard" key={chat.name}>
                <div className="imsg-status">
                  <span>9:41</span>
                  <span className="st-ic" aria-hidden="true">
                    <svg width="17" height="11" viewBox="0 0 17 11">
                      <rect x="0" y="7" width="3" height="4" rx="1" />
                      <rect x="4.7" y="4.5" width="3" height="6.5" rx="1" />
                      <rect x="9.3" y="2" width="3" height="9" rx="1" />
                      <rect x="14" y="0" width="3" height="11" rx="1" />
                    </svg>
                    <svg width="16" height="11" viewBox="0 0 16 11" fill="none">
                      <path d="M8 9.6a1.15 1.15 0 100-2.3 1.15 1.15 0 000 2.3z" fill="#000" />
                      <path
                        d="M3.2 5.1a6.4 6.4 0 019.6 0M5.3 7a3.6 3.6 0 015.4 0"
                        stroke="#000"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                      />
                    </svg>
                    <svg width="25" height="11" viewBox="0 0 25 11">
                      <rect
                        x="0.5"
                        y="0.5"
                        width="21"
                        height="10"
                        rx="2.6"
                        fill="none"
                        stroke="#000"
                        opacity=".35"
                      />
                      <rect x="2" y="2" width="17" height="7" rx="1.3" fill="#000" />
                      <rect x="22.6" y="3.6" width="2" height="4" rx="1" fill="#000" opacity=".35" />
                    </svg>
                  </span>
                </div>
                <div className="imsg-nav">
                  <span className="imsg-back">
                    ‹<span className="imsg-badge">{chat.badge}</span>
                  </span>
                  <div className="imsg-peer">
                    <div className="cav">
                      <SafeImg src={chat.avatar} alt={chat.name} fallbackLabel={chat.name[0]} />
                    </div>
                    <div className="pn">
                      {chat.name} <span className="chev">›</span>
                    </div>
                  </div>
                  <span className="imsg-video" aria-hidden="true">
                    <svg width="22" height="15" viewBox="0 0 22 15" fill="none">
                      <rect x="1" y="2" width="13" height="11" rx="3.2" fill="currentColor" />
                      <path d="M16 5.5l5-2.8v9.6l-5-2.8z" fill="currentColor" />
                    </svg>
                  </span>
                </div>
                <div className="chatbody">
                  <div className="imsg-day">
                    <b>{chat.day}</b> {chat.time}
                  </div>
                  <div className="msg">{chat.firstMsg}</div>
                  <SafeImg
                    className="chatimg"
                    src={chat.photo}
                    alt={chat.photoAlt}
                    fallbackLabel="Foto do livro"
                  />
                  <div className="msg">{chat.secondMsg}</div>
                  <div className="imsg-gap" />
                  <div className="msg sent tail-out">{chat.reply}</div>
                  <div className="imsg-gap" />
                  <div className="msg">{chat.lastMsg}</div>
                  <div className="imsg-delivered">Entregue</div>
                </div>
                <div className="imsg-input">
                  <span className="imsg-plus">+</span>
                  <span className="imsg-field">
                    Mensagem<span className="mic">🎤</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec dark" id="reviews">
        <div className="in">
          <div className="vrhead">
            <div className="eye">✦ Avaliações verificadas ✦</div>
            <h2>Pessoas reais, livros prontos de verdade</h2>
            <div className="rule" />
          </div>
          <AutoCarousel className="vrscroll">
            {VERIFIED_REVIEWS.map((rev) => (
              <div className="vrcard" key={rev.name}>
                <SafeImg className="vrimg" src={rev.img} alt={rev.name} fallbackLabel={rev.name} />
                <div className="vrb">
                  <div className="vrs">★★★★★</div>
                  <div className="vrq">{rev.quote}</div>
                  <div className="vrn">{rev.name}</div>
                  <div className="vrv">✓ Compra verificada</div>
                </div>
              </div>
            ))}
          </AutoCarousel>
          <div className="vrfoot">
            <div className="vrswipe">‹ Deslize para ver mais avaliações ›</div>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" id="offer">
        <div className="in">
          <div className="ohead">
            <span className="opill">Oferta especial</span>
            <div className="otoday">somente hoje</div>
            <p className="oline">Pagamento único. Acesso vitalício.</p>
            <div className="ocount">
              <div className="olbl">⏱ Esta oferta expira em</div>
              <div className="obox">
                <div>
                  <b>{clock.h}</b>
                  <span>Horas</span>
                </div>
                <i>:</i>
                <div>
                  <b>{clock.m}</b>
                  <span>Minutos</span>
                </div>
                <i>:</i>
                <div>
                  <b>{clock.s}</b>
                  <span>Segundos</span>
                </div>
              </div>
            </div>
          </div>

          <div className="offer-grid">
            <div className="tpaoffer basic">
              <span className="tpapill basic-pill">Opção inicial</span>
              <div className="tpaname">
                PLANO
                <br />
                ESSENCIAL
              </div>
              <div className="tpasub">{OFFERS.essential.subtitle}</div>
              <div className="tpaanchor">
                <s>{formatBRL(OFFERS.essential.compareAt)}</s>
                <span className="tpasave">{OFFERS.essential.saveLabel}</span>
              </div>
              <div className="tpaprice">{formatBRL(OFFERS.essential.price)}</div>
              <div className="tpapay">Pagamento único</div>

              <div className="tpalist">
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    🧵 <b>50+ moldes sensoriais imprimíveis</b> · tamanho real, peças numeradas
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    📄 <b>Níveis iniciante e fácil</b> · pronto para imprimir em casa
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    📝 <b>Lista básica de materiais</b> · feltros, linhas e fechos
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    ♾️ <b>Acesso digital imediato</b> · baixe em PDF
                  </span>
                </div>
                <div className="tpali muted">
                  <span className="ck">✕</span>
                  <span>
                    <b>Curso em vídeo de 6 livros completos</b>
                  </span>
                </div>
                <div className="tpali muted">
                  <span className="ck">✕</span>
                  <span>
                    <b>Biblioteca completa (300+ moldes) + 10 planos</b>
                  </span>
                </div>
              </div>

              <button
                type="button"
                className="tpacta basic"
                onClick={() => openCheckout('essential')}
              >
                QUERO O ESSENCIAL — {formatBRL(OFFERS.essential.price)}
                <small>Compra segura · Entrega digital imediata</small>
              </button>

              <div className="paytrust">
                <div className="securepay">
                  🛡 <b>Pagamento único</b> · sem assinatura · garantia de 14 dias
                </div>
              </div>
            </div>

            <div className="tpaoffer">
              <span className="tpapill">{OFFERS.complete.badge}</span>
              <div className="tpaname">ANIMAFELT</div>
              <div className="tpasub">{OFFERS.complete.subtitle}</div>
              <img
                src={animafeltOfferImg}
                alt="AnimaFelt™ — 378 moldes de feltro e biblioteca digital"
                className="tpaoffer-img"
                loading="eager"
                decoding="async"
                fetchPriority="auto"
              />
              <div className="tpaanchor">
                <s>{formatBRL(OFFERS.complete.compareAt)}</s>
                <span className="tpasave">{OFFERS.complete.saveLabel}</span>
              </div>
              <div className="tpaprice">{formatBRL(OFFERS.complete.price)}</div>
              <div className="tpapay">Pagamento único</div>

              <div className="tpalist">
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    📚 <b>Curso em Vídeo de Livros Sensoriais</b> · 6 livros completos, 40+ aulas
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    🧵 <b>Mais de 300 moldes imprimíveis</b> · tamanho real, cada peça numerada
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    🗺️ <b>10 Planos de Livros Prontos para Montar</b>
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    📕 <b>Kit Capa &amp; Encadernação</b> · com gabaritos exatos
                  </span>
                </div>
                <div className="tpali">
                  <span className="ck">✓</span>
                  <span>
                    🧩 <b>Banco de Silhuetas</b> · 100 formatos extras
                  </span>
                </div>
                <div className="tpali life">
                  <span className="ck">✓</span>
                  <span>
                    🚀 <b>Acesso VITALÍCIO</b> · novos moldes adicionados grátis
                  </span>
                </div>
              </div>

              <div className="tpabonus">
                <span className="bi">🎁</span>
                <div className="bt">
                  <b>MAIS 4 BÔNUS EXCLUSIVOS GRÁTIS</b>
                  <span>
                    Valor: <s>R$ 415</s>
                  </span>
                </div>
                <span className="free">HOJE: GRÁTIS</span>
              </div>

              <a
                href={OFFERS.complete.checkoutUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tpacta"
              >
                QUERO O COMPLETO — {formatBRL(OFFERS.complete.price)}
                <small>Compra segura · Entrega digital imediata</small>
              </a>

              <div className="paytrust">
                <div className="revpill">
                  <span className="q" style={{opacity: phraseVisible ? 1 : 0}}>
                    {REVIEW_PHRASES[phraseIdx]}
                  </span>
                  <span className="stars">★★★★★</span>
                  <span className="rate">4,9/5</span>
                </div>
                <div className="securepay">
                  🛡 <b>Pagamento seguro e protegido</b> · sem assinatura · licença comercial inclusa
                </div>
                <div className="paylogos">
                  <span className="paybadge color-visa">VISA</span>
                  <span className="paybadge" aria-label="Mastercard">
                    <svg width="30" height="18" viewBox="0 0 32 20">
                      <circle cx="13" cy="10" r="8" fill="#EB001B" />
                      <circle cx="19" cy="10" r="8" fill="#F79E1B" fillOpacity=".85" />
                    </svg>
                  </span>
                  <span className="paybadge color-amex">AMEX</span>
                  <span className="paybadge color-pay">Pay</span>
                  <span className="paybadge">
                    <span className="color-g">G</span>&nbsp;Pay
                  </span>
                </div>
              </div>
            </div>
          </div>

          <p className="note">
            Por que apenas {formatBRL(OFFERS.essential.price)} ou{' '}
            {formatBRL(OFFERS.complete.price)}? Porque é 100% digital: sem impressão, sem frete e
            sem intermediários. Os valores promocionais são por tempo limitado.
          </p>
        </div>
      </section>

      <section className="sec" id="guarantee">
        <div className="in">
          <div className="guar">
            <div className="seal">
              <b>14</b>
              <span>DIAS</span>
            </div>
            <h3>Faça seu primeiro livro sem nenhum risco</h3>
            <p>
              Baixe tudo, imprima um molde e faça sua primeira página. Se em até 14 dias você sentir
              que não tem tudo o que precisa para fazer e vender um livro sensorial, envie um e-mail
              e devolveremos cada centavo. Sem formulários, sem perguntas.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-paper" id="faq">
        <div className="in">
          <div className="sh">
            <div className="eye">Bom saber</div>
            <h2>As perguntas mais sinceras, respondidas</h2>
          </div>
          <div className="faq">
            {FAQS.map((item) => (
              <details key={item.q} open={item.open}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="sec finalcta" id="final">
        <div className="in">
          <div className="eye">Só mais uma coisa</div>
          <h2>
            Hoje à noite, em vez de rolar o feed, <em>faça uma página que vai ficar na memória.</em>
          </h2>
          <p>
            Escolha entre o <b>Plano Essencial por {formatBRL(OFFERS.essential.price)}</b> ou o{' '}
            <b>Pacote Completo por {formatBRL(OFFERS.complete.price)}</b> com mais de 300 moldes,
            curso em vídeo, sistema de vendas e todos os 4 bônus inclusos.
          </p>
          <div className="final-ctas">
            <button
              type="button"
              className="fcta secondary"
              onClick={() => openCheckout('essential')}
            >
              Essencial — {formatBRL(OFFERS.essential.price)}
            </button>
            <a
              href={OFFERS.complete.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="fcta"
            >
              Completo — {formatBRL(OFFERS.complete.price)} →
            </a>
          </div>
          <div className="ftrust">
            ★★★★★ 4,9 · <b>Download imediato</b> · <b>Acesso vitalício</b> ·{' '}
            <b>Garantia de 14 dias</b>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="fbrand">
          <div className="t">AnimaFelt</div>
        </div>
        <p className="foot-tagline">Livros sensoriais feitos à mão, página por página.</p>
        <p className="foot-legal">
          © AnimaFelt · Produto digital imediato · Pagamento único · Garantia de
          reembolso de 14 dias
          <br />
          <button
            type="button"
            className="foot-link"
            onClick={() => setLegalDoc('refund-policy')}
          >
            Política de reembolso
          </button>{' '}
          ·{' '}
          <button
            type="button"
            className="foot-link"
            onClick={() => setLegalDoc('privacy-policy')}
          >
            Privacidade
          </button>{' '}
          ·{' '}
          <button
            type="button"
            className="foot-link"
            onClick={() => setLegalDoc('terms-of-service')}
          >
            Termos de uso
          </button>{' '}
          ·{' '}
          <a
            href="mailto:hello@globalhustle.net"
            className="text-inherit underline decoration-white/30"
          >
            Contato
          </a>
        </p>
      </footer>

      <SalePopup />
      <UpsellModal
        open={upsellOpen}
        onAccept={acceptUpsell}
        onDecline={declineUpsell}
        onClose={() => setUpsellOpen(false)}
      />
      <CartDrawer
        open={cartOpen}
        selectedOffer={OFFERS[selectedOfferId]}
        onClose={() => setCartOpen(false)}
      />
      <LegalModal activeDoc={legalDoc} onClose={() => setLegalDoc(null)} />
    </>
  );
}
