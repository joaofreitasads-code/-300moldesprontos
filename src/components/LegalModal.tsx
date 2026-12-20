import {useEffect} from 'react';
import {LEGAL_DOCS, type LegalDocKey} from '../data/catalog';

interface LegalModalProps {
  activeDoc: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({activeDoc, onClose}: LegalModalProps) {
  useEffect(() => {
    if (!activeDoc) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeDoc, onClose]);

  if (!activeDoc) return null;
  const doc = LEGAL_DOCS[activeDoc];

  return (
    <div
      className="lg-ov"
      role="dialog"
      aria-modal="true"
      aria-label={doc.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lg-box">
        <h3>{doc.title}</h3>
        <p className="lg-date">{doc.updated}</p>
        {doc.sections.map((section) => (
          <div key={section.heading ?? section.body}>
            {section.heading ? <h4>{section.heading}</h4> : null}
            <p>{section.body}</p>
          </div>
        ))}
        <button type="button" className="lg-close" onClick={onClose}>
          Fechar
        </button>
      </div>
    </div>
  );
}
