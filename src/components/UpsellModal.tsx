import {useEffect} from 'react';
import animafeltOfferImg from '../assets/images/animafelt_offer.webp';
import {formatBRL, OFFERS} from '../data/catalog';

interface UpsellModalProps {
  open: boolean;
  onAccept: () => void;
  onDecline: () => void;
  onClose: () => void;
}

export function UpsellModal({open, onAccept, onDecline, onClose}: UpsellModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const extraDiff = OFFERS.completePromo.price - OFFERS.essential.price;

  return (
    <div
      className="up-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="up-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="up-card">
        <span className="up-ribbon">★ Oferta única · Só agora ★</span>
        <button type="button" className="up-close" aria-label="Fechar" onClick={onClose}>
          ✕
        </button>

        <h3 id="up-title" className="up-title">
          Espere! Leve o <em>Completo</em> por apenas {formatBRL(extraDiff)} a mais
        </h3>
        <p className="up-sub">
          Antes de finalizar o Plano Essencial, desbloqueie hoje o pacote completo do{' '}
          <b>AnimaFelt™</b> com mais de 50% de desconto.
        </p>

        <img
          src={animafeltOfferImg}
          alt="AnimaFelt™ — pacote completo com 378 moldes e biblioteca digital"
          className="up-img"
        />

        <div className="up-pricebox">
          <div className="up-anchor">
            <s>{formatBRL(OFFERS.complete.price)}</s>
            <span className="up-save">{OFFERS.completePromo.saveLabel}</span>
          </div>
          <div className="up-price">{formatBRL(OFFERS.completePromo.price)}</div>
          <div className="up-pay">Pagamento único · Acesso vitalício</div>
        </div>

        <ul className="up-list">
          <li>
            <span className="up-ck">✓</span>
            <span>
              <b>Mais de 300 moldes imprimíveis</b> em tamanho real
            </span>
          </li>
          <li>
            <span className="up-ck">✓</span>
            <span>
              <b>Curso em vídeo</b> com 6 livros completos (40+ aulas)
            </span>
          </li>
          <li>
            <span className="up-ck">✓</span>
            <span>
              <b>10 planos prontos</b> + Kit Capa &amp; Encadernação
            </span>
          </li>
          <li>
            <span className="up-ck">✓</span>
            <span>
              <b>4 bônus exclusivos grátis</b> + atualizações vitalícias
            </span>
          </li>
        </ul>

        <a
          href={OFFERS.completePromo.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="up-cta"
          onClick={onAccept}
        >
          SIM! QUERO O COMPLETO POR {formatBRL(OFFERS.completePromo.price)}
          <small>Liberação imediata · Economia de {formatBRL(OFFERS.completePromo.savings)}</small>
        </a>

        <a
          href={OFFERS.essential.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="up-decline"
          onClick={onDecline}
        >
          Não, obrigado — quero apenas o Essencial por {formatBRL(OFFERS.essential.price)}
        </a>
      </div>
    </div>
  );
}
