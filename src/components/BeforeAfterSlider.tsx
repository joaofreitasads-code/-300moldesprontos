import {useState} from 'react';
import {imgUrl} from '../data/catalog';
import {SafeImg} from './SafeImg';

export function BeforeAfterSlider() {
  const [pos, setPos] = useState(50);

  return (
    <>
      <div className="ba" id="ba">
        <SafeImg
          src={imgUrl('1792468731482_fp-ba-before-3715e2b0.webp')}
          alt="Folha de molde AnimaFelt impressa com feltros, tesoura e linha"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          fallbackLabel="Molde impresso"
        />
        <div
          className="ba-after-clip"
          style={{
            position: 'absolute',
            inset: 0,
            clipPath: `inset(0px 0px 0px ${pos}%)`,
          }}
        >
          <SafeImg
            src={imgUrl('1792468726384_fp-ba-after-99dea727.webp')}
            alt="Página finalizada do livro sensorial de feltro"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            fallbackLabel="Página pronta"
          />
        </div>
        <div className="bar" style={{left: `${pos}%`}} />
        <div className="knob" style={{left: `${pos}%`}}>
          ⇆
        </div>
        <span className="lbl l">Molde impresso</span>
        <span className="lbl r">Página pronta</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Comparar molde e página pronta"
        />
      </div>
      <div className="bahint">← arraste · é só imprimir, recortar e costurar por número ✿</div>
    </>
  );
}
