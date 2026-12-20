import {useState} from 'react';
import {WHO_TABS} from '../data/catalog';
import {SafeImg} from './SafeImg';

export function WhoTabs() {
  const [activeId, setActiveId] = useState(WHO_TABS[0].id);
  const current = WHO_TABS.find((t) => t.id === activeId) ?? WHO_TABS[0];

  return (
    <>
      <div className="tabs" role="tablist">
        {WHO_TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={tab.id === activeId}
            className={`tab${tab.id === activeId ? ' on' : ''}`}
            onClick={() => setActiveId(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="tpanel" role="tabpanel">
        <SafeImg src={current.img} alt={current.alt} fallbackLabel={current.label} />
        <div>
          <h3>{current.heading}</h3>
          <p>{current.body}</p>
          <ul>
            {current.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
