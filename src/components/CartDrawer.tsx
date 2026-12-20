import {useEffect, useMemo, useState} from 'react';
import {CART_ADDONS, formatBRL, type OfferPlan} from '../data/catalog';
import {SafeImg} from './SafeImg';

interface CartDrawerProps {
  open: boolean;
  selectedOffer: OfferPlan;
  onClose: () => void;
}

const BUMP_MESSAGES: Record<number, string> = {
  0: 'Adicione um extra para multiplicar sua renda! 💡',
  1: '🙌 Ótima escolha! Você está ampliando seu catálogo e aumentando seus ganhos.',
  2: '💪 Dois pacotes extras — você está montando um negócio de verdade. Continue assim!',
  3: '🎉 Três extras — você está totalmente equipada para dominar o mercado!',
  4: '🚀 Economia máxima desbloqueada. Você tem tudo o que precisa para vender mais.',
};

const TIMER_KEY = 'cpc_animafelt_end';
const TIMER_DURATION_MS = 15 * 60 * 1000;

function readInitialEnd(): number {
  try {
    const stored = Number.parseInt(window.sessionStorage.getItem(TIMER_KEY) ?? '', 10);
    if (stored && stored > Date.now()) return stored;
    const next = Date.now() + TIMER_DURATION_MS;
    window.sessionStorage.setItem(TIMER_KEY, String(next));
    return next;
  } catch {
    return Date.now() + TIMER_DURATION_MS;
  }
}

export function CartDrawer({open, selectedOffer, onClose}: CartDrawerProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [confirmed, setConfirmed] = useState(false);
  const [endTime, setEndTime] = useState<number>(() => Date.now() + TIMER_DURATION_MS);
  const [timeText, setTimeText] = useState('15:00');

  const bundleItem = CART_ADDONS.find((item) => item.isBundle)!;
  const singleItems = CART_ADDONS.filter((item) => !item.isBundle);
  const hasBundle = selectedIds.has(bundleItem.id);

  useEffect(() => {
    setEndTime(readInitialEnd());
  }, []);

  useEffect(() => {
    const update = () => {
      const remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
      const ss = String(remaining % 60).padStart(2, '0');
      setTimeText(`${mm}:${ss}`);
      if (remaining <= 0) {
        const next = Date.now() + TIMER_DURATION_MS;
        setEndTime(next);
        try {
          window.sessionStorage.setItem(TIMER_KEY, String(next));
        } catch {
          // ignore storage errors
        }
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [endTime]);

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

  const toggleAddon = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (id === bundleItem.id) {
        if (next.has(bundleItem.id)) {
          next.delete(bundleItem.id);
        } else {
          next.clear();
          next.add(bundleItem.id);
        }
        return next;
      }

      if (next.has(bundleItem.id)) {
        next.delete(bundleItem.id);
        next.add(id);
        return next;
      }

      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }

      const allSinglesPicked = singleItems.every((item) => next.has(item.id));
      if (allSinglesPicked) {
        next.clear();
        next.add(bundleItem.id);
      }
      return next;
    });
  };

  const {count, total, savings, chosenItems} = useMemo(() => {
    let addonTotal = 0;
    let addonSavings = 0;
    const picked = CART_ADDONS.filter((item) => selectedIds.has(item.id));
    for (const item of picked) {
      addonTotal += item.price;
      addonSavings += item.savings;
    }
    const c = hasBundle ? 4 : picked.length;
    return {
      count: c,
      total: selectedOffer.price + addonTotal,
      savings: selectedOffer.savings + addonSavings,
      chosenItems: picked,
    };
  }, [selectedIds, hasBundle, selectedOffer]);

  if (!open) return null;

  const handleClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <>
      <div id="cpc-overlay" onClick={handleClose} aria-hidden="true" />
      <div id="cpc-drawer" role="dialog" aria-modal="true" aria-label="Seu carrinho">
        <div className="cpc-topblock">
          <button type="button" className="cpc-close" aria-label="Fechar" onClick={handleClose}>
            ✕
          </button>
          <div className="cpc-topblock-header">
            <div className="cpc-topblock-icon">
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="8" cy="21" r="1" />
                <circle cx="19" cy="21" r="1" />
                <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
              </svg>
            </div>
            <div className="cpc-topblock-titles">
              <div className="cpc-title">SEU CARRINHO</div>
              <div className="cpc-subtitle">Revise seu pedido abaixo</div>
            </div>
          </div>
          <div className="cpc-topblock-timer">
            <div className="cpc-tt-left">
              <svg
                className="cpc-tt-icon"
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span className="cpc-tt-label">PREÇO ESPECIAL EXPIRA EM</span>
            </div>
            <span className="cpc-tt-digits">{timeText}</span>
          </div>
        </div>

        <div className="cpc-body">
          {confirmed ? (
            <div className="cpc-confirm">
              <div className="cpc-confirm-ico">✓</div>
              <h4>Pedido Reservado!</h4>
              <p>
                Esta é uma prévia local do checkout do AnimaFelt™. Nenhum pagamento real
                foi cobrado.
              </p>
              <div className="cpc-confirm-summary">
                <div className="cpc-confirm-row">
                  <span>{selectedOffer.title}</span>
                  <span>{formatBRL(selectedOffer.price)}</span>
                </div>
                {chosenItems.map((item) => (
                  <div className="cpc-confirm-row" key={item.id}>
                    <span>{item.title}</span>
                    <span>{formatBRL(item.price)}</span>
                  </div>
                ))}
                <div className="cpc-confirm-row total">
                  <span>Total</span>
                  <span>{formatBRL(total)}</span>
                </div>
              </div>
              <button type="button" className="cpc-back-btn" onClick={() => setConfirmed(false)}>
                ← Editar carrinho
              </button>
            </div>
          ) : (
            <>
              <div className="cpc-main">
                <SafeImg
                  src={selectedOffer.img}
                  alt={selectedOffer.title}
                  className="cpc-main-img"
                  fallbackLabel="Kit"
                />
                <div className="cpc-main-info">
                  <div className="cpc-main-titlerow">
                    <p className="cpc-main-title">{selectedOffer.title}</p>
                    <span className="cpc-main-badge">PRINCIPAL</span>
                  </div>
                  <p className="cpc-main-desc">{selectedOffer.desc}</p>
                  <div className="cpc-main-pricing">
                    <span className="cpc-main-price">{formatBRL(selectedOffer.price)}</span>
                    <span className="cpc-main-compare">{formatBRL(selectedOffer.compareAt)}</span>
                  </div>
                </div>
              </div>

              <div className="cpc-bumps-header">
                <span className="cpc-bumps-line" />
                <span className="cpc-bumps-label">✦ Adicionais Recomendados</span>
                <span className="cpc-bumps-line" />
              </div>

              {CART_ADDONS.map((item) => {
                const isSelected = selectedIds.has(item.id);
                const isIncluded = !item.isBundle && hasBundle;
                const actionLabel = isSelected
                  ? '✓ ADICIONADO'
                  : isIncluded
                    ? '✓ INCLUSO'
                    : '+ ADICIONAR';

                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`cpc-bump${item.isBundle ? ' cpc-bundle' : ''}${
                      isSelected ? ' selected' : ''
                    }${isIncluded ? ' in-bundle' : ''}`}
                    onClick={() => toggleAddon(item.id)}
                    aria-pressed={isSelected || isIncluded}
                  >
                    {item.tag ? <span className="cpc-bundle-tag">{item.tag}</span> : null}
                    <div className="cpc-bump-row">
                      <span className="cpc-add-box">{isSelected || isIncluded ? '✓' : ''}</span>
                      <SafeImg
                        src={item.img}
                        alt={item.title}
                        className="cpc-bump-img"
                        fallbackLabel="Extra"
                      />
                      <div className="cpc-bump-info">
                        <div className="cpc-bump-title-row">
                          <p className="cpc-bump-title">{item.title}</p>
                          <span className="cpc-bump-pct">{item.pct}</span>
                        </div>
                        <p className="cpc-bump-desc">{item.desc}</p>
                        <div className="cpc-bump-pricing">
                          <span className="cpc-bump-price">{formatBRL(item.price)}</span>
                          <span className="cpc-bump-compare">{formatBRL(item.compareAt)}</span>
                          <span className="cpc-add-txt">{actionLabel}</span>
                        </div>
                        {item.isBundle ? (
                          <p className="cpc-bundle-save">Você economiza {formatBRL(item.savings)}</p>
                        ) : null}
                      </div>
                    </div>
                  </button>
                );
              })}

              <div className="cpc-bumps-cta" data-count={count}>
                <span className="cpc-bumps-cta-text">{BUMP_MESSAGES[count] ?? BUMP_MESSAGES[0]}</span>
              </div>
            </>
          )}
        </div>

        {!confirmed ? (
          <div className="cpc-footer">
            <div className="cpc-totals">
              {count > 0 ? (
                <div className="cpc-discount-row">
                  <span>✦ Você Economiza</span>
                  <span>-{formatBRL(savings)}</span>
                </div>
              ) : null}
              <div className="cpc-subtotal-row">
                <span className="cpc-subtotal-lbl">TOTAL</span>
                <span className="cpc-subtotal-val">{formatBRL(total)}</span>
              </div>
            </div>
            <a
              href={selectedOffer.checkoutUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cpc-checkout-btn"
              onClick={handleClose}
            >
              CONCLUIR MINHA COMPRA
            </a>
            <p className="cpc-secure">
              🔒 Pagamento 100% Seguro · Acesso imediato enviado para o seu e-mail
            </p>
          </div>
        ) : null}
      </div>
    </>
  );
}
