import { Icon } from '../icons.jsx';
import { CATEGORIES } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';
import { ShoeArt, CAT_SHOE_TYPE } from '../shoeArt.jsx';
import { t } from '../i18n/translations.js';

const FOOTPRINTS = [
  { x: '6%', y: '70%', r: -18 },
  { x: '14%', y: '55%', r: 8 },
  { x: '21%', y: '42%', r: -14 },
  { x: '29%', y: '30%', r: 10 },
  { x: '36%', y: '20%', r: -16 },
];

export default function Home({ navigate, popularPicks, wish, onToggleWish, onAddToCart, onOpenDetail, lang }) {
  return (
    <section>
      <div className="hero">
        <div className="hero-glow"></div>
        <div className="footprint-trail">
          {FOOTPRINTS.map((fp, i) => (
            <svg key={i} viewBox="0 0 24 24" fill="#cf9f4c" style={{ left: fp.x, top: fp.y, transform: `rotate(${fp.r}deg)` }}>
              <ellipse cx="12" cy="15" rx="6" ry="8" />
              <ellipse cx="12" cy="4" rx="3.2" ry="3.6" />
            </svg>
          ))}
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow">{t(lang, 'hero.eyebrow')}</div>
            <h1>
              {t(lang, 'hero.line1')} <br />
              {t(lang, 'hero.line2')} <span className="accent">{t(lang, 'hero.accent')}</span>
            </h1>
            <p>{t(lang, 'hero.desc')}</p>
            <div className="hero-actions">
              <button className="btn btn-primary" onClick={() => navigate('products')}>{t(lang, 'hero.btnProducts')}</button>
              <button className="btn btn-outline" onClick={() => navigate('about')}>{t(lang, 'hero.btnAbout')}</button>
            </div>
          </div>
          <div className="hero-visual">
            <ShoeArt type="sport" className="hero-shoe-art" />
            <div className="hero-badge">
              <div className="stars">★★★★★</div>
              <div className="lbl">{t(lang, 'hero.badge')}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="cat-strip">
        <div className="cat-row">
          {CATEGORIES.map((c) => (
            <div key={c.id} className="cat-item" onClick={() => navigate('products', c.id !== 'aksiya' ? { cat: c.id } : {})}>
              <div className="cat-icon">
                {c.id === 'aksiya' ? Icon.award({ width: 22, height: 22 }) : <ShoeArt type={CAT_SHOE_TYPE[c.id]} style={{ width: '80%' }} />}
              </div>
              <span>{t(lang, `categories.${c.id}`)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="features-bar">
        <div className="features-row">
          <div className="feature-item"><div className="fi-icon">{Icon.award({ width: 20, height: 20 })}</div><div><h4>{t(lang, 'features.qualityT')}</h4><p>{t(lang, 'features.qualityD')}</p></div></div>
          <div className="feature-item"><div className="fi-icon">{Icon.truck({ width: 20, height: 20 })}</div><div><h4>{t(lang, 'features.deliveryT')}</h4><p>{t(lang, 'features.deliveryD')}</p></div></div>
          <div className="feature-item"><div className="fi-icon">{Icon.refresh({ width: 20, height: 20 })}</div><div><h4>{t(lang, 'features.returnsT')}</h4><p>{t(lang, 'features.returnsD')}</p></div></div>
          <div className="feature-item"><div className="fi-icon">{Icon.headset({ width: 20, height: 20 })}</div><div><h4>{t(lang, 'features.supportT')}</h4><p>{t(lang, 'features.supportD')}</p></div></div>
        </div>
      </div>

      <div className="products-section">
        <div className="container">
          <div className="section-head">
            <h2>{t(lang, 'home.popularTitle')}</h2>
            <a className="view-all" onClick={() => navigate('products')}>
              {t(lang, 'home.viewAll')} {Icon.arrow({ width: 15, height: 15 })}
            </a>
          </div>
          <div className="grid-products">
            {popularPicks.map((p) => (
              <ProductCard key={p.id} p={p} wished={wish.has(p.id)} onToggleWish={onToggleWish} onAddToCart={onAddToCart} onOpenDetail={onOpenDetail} />
            ))}
          </div>
        </div>
      </div>

      <div className="cta-banner">
        <div>
          <h3>{t(lang, 'home.ctaTitle')}</h3>
          <p>{t(lang, 'home.ctaDesc')}</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('products')}>{t(lang, 'home.ctaBtn')}</button>
      </div>
    </section>
  );
}
