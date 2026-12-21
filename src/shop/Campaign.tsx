import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Pause, Play } from 'lucide-react';

const edits = [
  [
    'The fragrance edit',
    'Find your',
    'signature scent',
    'Original perfumes, delivered free across Juba.',
    'Shop perfumes',
    '/category/perfume',
    'lattafa_afeef.jpg',
    'Lattafa Afeef',
    'sig-afeef',
  ],
  [
    'The skincare edit',
    'Start with',
    'a fresh face',
    'CeraVe cleansers, serums and moisturizers.',
    'Shop skincare',
    '/category/skincare',
    'cerave_foaming_cleanser.jpg',
    'CeraVe Foaming Cleanser',
    'cerave-foaming-cleanser',
  ],
  [
    'The Hawas collection',
    'Cool notes,',
    'bold scents',
    'Discover the Hawas collection by Rasasi.',
    'Explore Hawas',
    '/collections/hawas',
    'hawas_ice.png',
    'Hawas Ice',
    'hawas-ice',
  ],
];
export function Campaign() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hover, setHover] = useState(false);
  const start = useRef(0);
  const [label, title, italic, desc, action, path, image, name, id] = edits[index];
  useEffect(() => {
    if (paused || hover) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % edits.length), 7200);
    return () => clearTimeout(timer);
  }, [paused, hover, index]);
  function move(delta: number) {
    setPaused(true);
    setIndex((i) => (i + delta + edits.length) % edits.length);
  }
  return (
    <section
      data-paused={paused}
      className={'campaign edit-' + index}
      aria-label="Featured collections"
      aria-roledescription="carousel"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={(e) => {
        if (e.target.matches(':focus-visible')) setPaused(true);
      }}
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const delta = e.changedTouches[0].clientX - start.current;
        if (Math.abs(delta) > 60) move(delta < 0 ? 1 : -1);
      }}
    >
      <div className="shop-wrap stage">
        <div key={index} className="pitch" aria-live={paused ? 'polite' : 'off'}>
          <span className="eyebrow">{label}</span>
          <h1>
            {title} <em>{italic}</em>
          </h1>
          <p>{desc}</p>
          <Link className="shop-button" to={path}>
            {action}
            <ArrowRight size={19} />
          </Link>
        </div>
        <Link className="spotlight" to={'/product/' + id} aria-label={'View ' + name}>
          <i aria-hidden="true">✦</i>
          <i aria-hidden="true">✦</i>
          <img key={id} src={'/images/' + image} alt={name} fetchPriority="high" />
          <span>{name} ↗</span>
        </Link>
        <nav className="slides" aria-label="Showcase controls">
          <button aria-label="Previous slide" onClick={() => move(-1)}>
            <ArrowLeft size={18} />
          </button>
          <span>
            0{index + 1} <b>/</b> 03
          </span>
          <button aria-label="Next slide" onClick={() => move(1)}>
            <ArrowRight size={18} />
          </button>
          <button
            aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
            onClick={() => {
              setHover(false);
              setPaused((v) => !v);
            }}
          >
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </nav>
      </div>
    </section>
  );
}
