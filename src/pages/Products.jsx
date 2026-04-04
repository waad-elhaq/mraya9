import { useEffect, useMemo, useRef, useState } from 'react';
import { useLoaderData } from 'react-router-dom';
import { useNavigate, useOutletContext, useSearchParams } from 'react-router-dom';
import { Alert, Button, Card, Flex, Pagination, Select, Input } from 'antd';

const PRODUCTS_PER_PAGE = 8;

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
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart } = useOutletContext();
  const displayProducts = Array.isArray(products) ? products : [];
  const [filterBy, setFilterBy] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [searchText, setSearchText] = useState('');
  const pageFromQuery = Number(searchParams.get('page'));
  const [currentPage, setCurrentPage] = useState(
    Number.isInteger(pageFromQuery) && pageFromQuery > 0 ? pageFromQuery : 1
  );

  const parsePrice = (value) => {
    const text = String(value ?? '').replace(',', '.');
    const match = text.match(/-?\d+(\.\d+)?/);
    const amount = Number(match?.[0] ?? 0);
    return Number.isFinite(amount) ? amount : 0;
  };

  const getFamily = (product) => String(product?.title ?? '').trim().split(/\s+/)[0] ?? '';

  const filterOptions = useMemo(() => {
    return Array.from(new Set(displayProducts.map((product) => getFamily(product)).filter(Boolean)));
  }, [displayProducts]);

  const filterSelectOptions = useMemo(
    () => [
      { value: 'all', label: 'Tous les produits' },
      ...filterOptions.map((option) => ({ value: option, label: option })),
    ],
    [filterOptions]
  );

  const sortSelectOptions = useMemo(
    () => [
      { value: 'default', label: 'Par defaut' },
      { value: 'price-asc', label: 'Prix croissant' },
      { value: 'price-desc', label: 'Prix decroissant' },
      { value: 'name-asc', label: 'Nom A-Z' },
      { value: 'name-desc', label: 'Nom Z-A' },
    ],
    []
  );

  const visibleProducts = useMemo(() => {
    let next = [...displayProducts];

    if (filterBy !== 'all') {
      next = next.filter((product) => getFamily(product).toLowerCase() === filterBy.toLowerCase());
    }

    if (searchText.trim() !== '') {
      const search = searchText.trim().toLowerCase();
      next = next.filter(
        (product) =>
          String(product.title ?? '').toLowerCase().includes(search) ||
          String(product.description ?? '').toLowerCase().includes(search)
      );
    }

    switch (sortBy) {
      case 'price-asc':
        next.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
        break;
      case 'price-desc':
        next.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
        break;
      case 'name-asc':
        next.sort((a, b) => String(a.title ?? '').localeCompare(String(b.title ?? ''), 'fr'));
        break;
      case 'name-desc':
        next.sort((a, b) => String(b.title ?? '').localeCompare(String(a.title ?? ''), 'fr'));
        break;
      default:
        break;
    }

    return next;
  }, [displayProducts, filterBy, sortBy, searchText]);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE)),
    [visibleProducts.length]
  );

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
    const endIndex = startIndex + PRODUCTS_PER_PAGE;
    return visibleProducts.slice(startIndex, endIndex);
  }, [currentPage, visibleProducts]);

  useEffect(() => {
    setCurrentPage(1);
  }, [filterBy, sortBy]);

  useEffect(() => {
    const queryPage = Number(searchParams.get('page'));
    const safeQueryPage = Number.isInteger(queryPage) && queryPage > 0 ? queryPage : 1;

    if (safeQueryPage !== currentPage) {
      setCurrentPage(safeQueryPage);
    }
  }, [searchParams, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  useEffect(() => {
    const nextParams = new URLSearchParams(searchParams);

    if (currentPage <= 1) {
      nextParams.delete('page');
    } else {
      nextParams.set('page', String(currentPage));
    }

    if (nextParams.toString() !== searchParams.toString()) {
      setSearchParams(nextParams, { replace: true });
    }
  }, [currentPage, searchParams, setSearchParams]);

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

      {displayProducts.length > 0 && (
        <div className="products-controls">
          <div className='controls-partition'>
            <label className="products-control-label">Rechercher</label>
            <Input.Search
              className="products-control-search"
              placeholder="Rechercher un produit..."
              value={searchText}
              onChange={e => setSearchText(e.target.value)}
              allowClear
              enterButton
              style={{ width: '100%' }}
            />
          </div>
          
          <div className='products-selections'>
            <div className='controls-partition'>
              <label className="products-control-label">Filtrer par</label>
              <Select
                className="products-control-select"
                value={filterBy}
                options={filterSelectOptions}
                onChange={(value) => setFilterBy(value)}
                popupClassName="products-select-dropdown"
                listHeight={220}
              />
            </div>

            <div className='controls-partition' style={{alignItems: 'flex-end'}}>
              <label className="products-control-label">Trier</label>
              <Select
                className="products-control-select"
                value={sortBy}
                options={sortSelectOptions}
                onChange={(value) => setSortBy(value)}
                popupClassName="products-select-dropdown"
                listHeight={220}
              />
            </div>
          </div>
        </div>
      )}

      {displayProducts.length > 0 && visibleProducts.length === 0 && (
        <Alert
          message="Aucun produit ne correspond a ce filtre."
          type="info"
          showIcon
          style={{ width: '100%', maxWidth: 560, marginBottom: 24 }}
        />
      )}

      <Flex gap={24} wrap justify='center' style={{ width: '100%' }}>
        {paginatedProducts.map((product) => (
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

      {visibleProducts.length > 0 && (
        <Flex justify="center" style={{ width: '100%', marginTop: 26 }}>
          <Pagination
            className="products-pagination"
            current={currentPage}
            pageSize={PRODUCTS_PER_PAGE}
            total={visibleProducts.length}
            showSizeChanger={false}
            onChange={(page) => setCurrentPage(page)}
          />
        </Flex>
      )}
    </div>
  );
}