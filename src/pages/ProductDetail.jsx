import { useLoaderData, useNavigate, useOutletContext } from 'react-router-dom';
import { Button } from 'antd';

export default function ProductDetail() {
  const product = useLoaderData();
  const navigate = useNavigate();
  const { addToCart } = useOutletContext();

  const parsePrice = (value) => {
    const text = String(value ?? '').replace(',', '.');
    const match = text.match(/-?\d+(\.\d+)?/);
    const amount = Number(match?.[0] ?? 0);
    return Number.isFinite(amount) ? amount : 0;
  };

  const imageSrc = product.image || product.avatar || '/mrayakLogoCrop.png';
  const family = String(product.title ?? '').trim().split(/\s+/)[0] ?? 'Creation';
  const numericPrice = parsePrice(product.price);

  return (
    <section className="product-detail-page" aria-labelledby="product-detail-title">

      <div className="product-detail-shell">
        <button
          type="button"
          className="product-detail-back"
          onClick={() => navigate('/products')}
        >
          {'<'} Retour aux produits
        </button>

        <article className="product-detail-card">
          <div className="product-detail-media-wrap">
            <span className="product-detail-badge">Signature {family}</span>
            <img src={imageSrc} alt={product.title} loading="lazy" className="product-detail-media" />
          </div>

          <div className="product-detail-content">
            <p className="product-detail-eyebrow">Collection gourmande</p>
            <h1 id="product-detail-title" className="product-detail-title">{product.title}</h1>

            <p className="product-detail-description">{product.description}</p>

            <div className="product-detail-pill-row" role="list" aria-label="Product highlights">
              <span className="product-detail-pill" role="listitem">Artisanal</span>
              <span className="product-detail-pill" role="listitem">Prepare frais</span>
              <span className="product-detail-pill" role="listitem">Edition maison</span>
            </div>

            <div className="product-detail-price-row">
              <div>
                <span className="product-detail-price-label">Prix</span>
                <div className="product-detail-price">{product.price}</div>
              </div>
            </div>

            <div className="product-detail-actions">
              <Button className="product-detail-secondary" onClick={() => navigate('/products')}>
                Continuer mes choix
              </Button>

              <Button
                type="primary"
                className="product-detail-primary"
                onClick={() => {
                  addToCart(product);
                  navigate('/purchase', { state: { product } });
                }}
              >
                Acheter maintenant
              </Button>
            </div>
          </div>
        </article>

        <p className="product-detail-footer-note">
          Une creation douce, equilibree et pensee pour un moment qui fait du bien.
        </p>
      </div>

      <div className="product-detail-orb product-detail-orb-left" aria-hidden="true" />
      <div className="product-detail-orb product-detail-orb-right" aria-hidden="true" />
    </section>
  );
}
