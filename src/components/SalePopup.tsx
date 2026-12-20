import {useEffect, useRef, useState} from 'react';
import {FACES, SOCIAL_ACTS, SOCIAL_PEOPLE, SOCIAL_TIMES} from '../data/catalog';
import {SafeImg} from './SafeImg';

export function SalePopup() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(3);
  const [actIndex, setActIndex] = useState(3);
  const [timeIndex, setTimeIndex] = useState(2);
  const lastRef = useRef(3);

  useEffect(() => {
    let hideTimer: number | null = null;
    let nextTimer: number | null = null;

    const showNext = () => {
      let nextIdx = lastRef.current;
      while (nextIdx === lastRef.current) {
        nextIdx = Math.floor(Math.random() * SOCIAL_PEOPLE.length);
      }
      lastRef.current = nextIdx;
      setIndex(nextIdx);
      setActIndex(Math.floor(Math.random() * SOCIAL_ACTS.length));
      setTimeIndex(Math.floor(Math.random() * SOCIAL_TIMES.length));
      setVisible(true);

      hideTimer = window.setTimeout(() => {
        setVisible(false);
        nextTimer = window.setTimeout(showNext, 9000 + Math.random() * 7000);
      }, 5500);
    };

    nextTimer = window.setTimeout(showNext, 4500);

    return () => {
      if (hideTimer !== null) window.clearTimeout(hideTimer);
      if (nextTimer !== null) window.clearTimeout(nextTimer);
    };
  }, []);

  const person = SOCIAL_PEOPLE[index];
  const act = SOCIAL_ACTS[actIndex];
  const time = SOCIAL_TIMES[timeIndex];

  return (
    <div className={`salepop${visible ? ' show' : ''}`} role="status" aria-live="polite">
      <div className="spav">
        <SafeImg src={FACES[person.f]} alt={person.n} fallbackLabel={person.n.slice(0, 1)} />
      </div>
      <div>
        <div className="sptx">
          <b>{person.n}</b> {act.prefix}
          <b>{act.bold}</b>
        </div>
        <div className="spmeta">
          <span className="spdot" />
          <span>
            {time} · {person.c}
          </span>
        </div>
      </div>
      <button
        type="button"
        className="spx"
        aria-label="Fechar"
        onClick={() => setVisible(false)}
      >
        ✕
      </button>
    </div>
  );
}
