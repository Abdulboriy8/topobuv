import { Icon } from '../icons.jsx';
import { CATEGORIES } from '../data/products.js';
import { t } from '../i18n/translations.js';

export default function Footer({ navigate, lang }) {
  return (
    <footer className="site">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="brand" onClick={() => navigate('home')}>
            <div className="brand-mark">{Icon.bootFilled({ width: 24, height: 24 })}</div>
            <div className="brand-text">
              <div className="name">TOPOBUV UZBEKISTAN</div>
            </div>
          </a>
          <p>{t(lang, 'footer.tagline')}</p>
        </div>
        <div className="footer-col">
          <h4>{t(lang, 'footer.productsTitle')}</h4>
          <ul>
            {CATEGORIES.filter((c) => c.id !== 'aksiya').map((c) => (
              <li key={c.id}>
                <a onClick={() => navigate('products', { cat: c.id })}>{t(lang, `categories.${c.id}`)}</a>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t(lang, 'footer.customerTitle')}</h4>
          <ul>
            <li><a onClick={() => navigate('contact')}>{t(lang, 'footer.delivery')}</a></li>
            <li><a onClick={() => navigate('contact')}>{t(lang, 'footer.payment')}</a></li>
            <li><a onClick={() => navigate('contact')}>{t(lang, 'footer.returns')}</a></li>
            <li><a onClick={() => navigate('contact')}>{t(lang, 'footer.faq')}</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>{t(lang, 'footer.contactTitle')}</h4>
          <div className="fc-item">{Icon.phone({ width: 15, height: 15 })}<span>+998 (98) 383-80-00</span></div>
          <div className="fc-item">{Icon.pin({ width: 15, height: 15 })}<span>Toshkent, Uch Qahramon bozori, E blok 3-do'kon</span></div>
          <div className="fc-item">{Icon.mail({ width: 15, height: 15 })}<span>topobuv_uzbekistan@mail.uz</span></div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>{t(lang, 'footer.rights')}</p>
        <div className="footer-legal">
          <a>{t(lang, 'footer.terms')}</a>
          <a>{t(lang, 'footer.privacy')}</a>
        </div>
      </div>
    </footer>
  );
}
