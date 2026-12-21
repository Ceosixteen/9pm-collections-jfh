import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../home/components/Header';
import { Footer } from '../home/components/Footer';
import { GUIDES } from '../../content/guides.mjs';
import { usePageMeta } from '../../lib/usePageMeta';

const TITLE = 'Guides to authentic perfume in Juba and East Africa | Juba Fashion Hub';
const DESCRIPTION =
  'Practical guides from a Juba perfume shop: how to buy a real bottle in South Sudan, what original means across East Africa, and which scents hold up in the heat.';

export default function BlogIndex() {
  usePageMeta(TITLE, DESCRIPTION, '/blog');

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="store">
      <Header />
      <main className="shop-wrap">
        <div className="crumb">
          <Link to="/">Home</Link> / Buying guides
        </div>
        <h1>The Juba Journal</h1>
        <div className="stories">
          {GUIDES.map((guide, i) => (
            <Link to={'/blog/' + guide.slug} key={guide.slug}>
              <img
                alt=""
                src={'/images/' + ['9pm_pour_femme.jpg', 'lattafa_afeef.jpg', '9am_dive.jpg'][i % 3]}
              />
              <div>
                <span className="eyebrow">
                  {guide.place} · {guide.date}
                </span>
                <h2>{guide.title}</h2>
                <p>{guide.description}</p>
                <b>Read the guide →</b>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
