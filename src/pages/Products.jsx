import { useEffect, useRef, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { useNavigate, useOutletContext } from 'react-router-dom';
import { Alert, Button, Card, Flex } from 'antd';

function LazyCard({ style, children }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '150px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        ...style,
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(24px)',
        transition: visible ? 'opacity 0.45s ease, transform 0.45s ease' : 'none',
      }}
    >
      {children}
    </div>
  );
}

export default function Products() {
  const products = useLoaderData();
  const navigate = useNavigate();
  const { addToCart } = useOutletContext();
  const displayProducts = Array.isArray(products) ? products : [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <img src="/mrayakLogoCrop.png" alt="mrayak logo" id="mrayakLogoBody" />

      {displayProducts.length === 0 && (
        <Alert
          message="Aucun produit disponible pour le moment."
          type="info"
          showIcon
          style={{ maxWidth: 560, marginBottom: 24 }}
        />
      )}

      <Flex gap={24} wrap justify='center' style={{ width: '100%' }}>
        {displayProducts.map((product) => (
          <LazyCard key={`${product.id}-${product.title}`} style={{ width: 'min(86vw, 320px)' }}>
            <Card
              className="product-card"
              style={{ width: '100%', cursor: 'pointer' }}
              onClick={() => navigate(`/products/${product.id}`)}
              cover={
                <img
                  src={product.image || product.avatar}
                  alt={product.title}
                  loading="lazy"
                  className="product-card-image"
                />
              }
              actions={[
                <Button
                  key="show"
                  type="text"
                  icon={<img src="https://cdn-icons-png.flaticon.com/128/709/709612.png" alt="show" width="22" height="22" />}
                  onClick={(e) => { e.stopPropagation(); navigate(`/products/${product.id}`); }}
                >
                  Voir
                </Button>,
                <Button
                  key="buy"
                  type="text"
                  icon={<img src="https://cdn-icons-png.flaticon.com/128/2420/2420157.png" alt="buy" width="22" height="22" />}
                  onClick={(e) => {
                    e.stopPropagation();
                    addToCart(product);
                    navigate('/purchase', { state: { product } });
                  }}
                >
                  Acheter
                </Button>,
              ]}
            >
              <Card.Meta
                title={product.title}
                description={
                  <div>
                    <div className="product-card-description">{product.description}</div>
                    <strong style={{ color: '#1f9d55', fontSize: '1.2rem' }}>{product.price}</strong>
                  </div>
                }
              />
            </Card>
          </LazyCard>
        ))}
      </Flex>
    </div>
  );
}