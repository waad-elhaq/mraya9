import { useLoaderData, useNavigate, useOutletContext } from 'react-router-dom';
import { Button, Card, Space } from 'antd';

export default function ProductDetail() {
  const product = useLoaderData();
  const navigate = useNavigate();
  const { addToCart } = useOutletContext();

  return (
    <section style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
      <h1 style={{ color: '#562F00' }}>Product Detail</h1>
      <Card
        style={{ width: 'min(92vw, 620px)', marginBottom: 24 }}
        cover={
          <img
            src={product.image || product.avatar}
            alt={product.title}
            loading="lazy"
            className="product-card-image"
          />
        }
      >
        <Card.Meta
          title={product.title}
          description={
            <div>
              <div style={{ marginBottom: 12 }}>{product.description}</div>
              <strong style={{ color: '#1f9d55', fontSize: '1.2rem' }}>{product.price}</strong>
            </div>
          }
        />
      </Card>

      <Space size="middle" wrap>
        <Button onClick={() => navigate('/products')}>Back to Products</Button>
        <Button
          type="primary"
          onClick={() => {
            addToCart(product);
            navigate('/purchase', { state: { product } });
          }}
        >
          Acheter
        </Button>
      </Space>
    </section>
  );
}
