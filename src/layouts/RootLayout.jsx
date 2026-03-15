import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Dropdown, Layout, Menu } from 'antd';

const { Header, Content, Footer } = Layout;

const NAV_ITEMS = [
  {
    key: 'home',
    to: '/',
    icon: 'https://cdn-icons-png.flaticon.com/128/1946/1946488.png',
    alt: 'home',
    nameFr: 'Accueil',
    width: 30,
  },
  {
    key: 'products',
    to: '/products',
    icon: 'https://cdn-icons-png.flaticon.com/128/126/126122.png',
    alt: 'products',
    nameFr: 'Produits',
    width: 30,
  },
  {
    key: 'about',
    to: '/about',
    icon: 'https://cdn-icons-png.flaticon.com/128/15399/15399571.png',
    alt: 'about',
    nameFr: 'A propos',
    width: 35,
  },
  {
    key: 'purchase',
    to: '/purchase',
    icon: 'https://cdn-icons-png.flaticon.com/128/2420/2420157.png',
    alt: 'purchase',
    nameFr: 'Achat',
    width: 35,
  },
];

export default function RootLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isSticky, setIsSticky] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const parsePrice = useCallback((value) => {
    const text = String(value ?? '').replace(',', '.');
    const match = text.match(/-?\d+(\.\d+)?/);
    const amount = Number(match?.[0] ?? 0);
    return Number.isFinite(amount) ? amount : 0;
  }, []);

  const addToCart = useCallback((product) => {
    if (!product) {
      return;
    }

    setCartItems((previous) => {
      const productKey = String(product.id ?? product.title);
      const index = previous.findIndex((item) => String(item.id ?? item.title) === productKey);

      if (index === -1) {
        return [...previous, { ...product, quantity: 1 }];
      }

      const next = [...previous];
      const current = next[index];
      next[index] = { ...current, quantity: (current.quantity ?? 1) + 1 };
      return next;
    });
  }, []);

  const updateCartItemQuantity = useCallback((productKey, quantity) => {
    const safeQuantity = Number(quantity);
    if (!Number.isFinite(safeQuantity)) {
      return;
    }

    setCartItems((previous) => {
      const normalizedKey = String(productKey);
      return previous
        .map((item) => {
          const currentKey = String(item.id ?? item.title);
          if (currentKey !== normalizedKey) {
            return item;
          }

          return { ...item, quantity: Math.max(0, Math.floor(safeQuantity)) };
        })
        .filter((item) => (item.quantity ?? 0) > 0);
    });
  }, []);

  const removeFromCart = useCallback((productKey) => {
    setCartItems((previous) => previous.filter((item) => String(item.id ?? item.title) !== String(productKey)));
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + (item.quantity ?? 1), 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + parsePrice(item.price) * (item.quantity ?? 1), 0),
    [cartItems, parsePrice]
  );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname, location.search]);

  useEffect(() => {
    const prefetchPages = () => {
      import('../pages/Home.jsx');
      import('../pages/Products.jsx');
      import('../pages/ProductDetail.jsx');
      import('../pages/About.jsx');
      import('../pages/Purchase.jsx');
    };

    prefetchPages();
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');

    const updateMobile = (event) => {
      setIsMobile(event.matches);
      if (!event.matches) {
        setIsMobileMenuOpen(false);
      }
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', updateMobile);
    return () => mediaQuery.removeEventListener('change', updateMobile);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY >= 64);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const selectedKey = useMemo(() => {
    const pathname = location.pathname.toLowerCase();
    const current = NAV_ITEMS.find((item) => {
      if (item.to === '/') {
        return pathname === '/';
      }
      return pathname.startsWith(item.to);
    });
    return current?.key ?? 'home';
  }, [location.pathname]);

  const menuItems = NAV_ITEMS.map((item) => ({
    key: item.key,
    label: (
      <NavLink to={item.to} className="top-nav-link">
        <img src={item.icon} alt={item.alt} width={item.width} className="top-nav-icon" />
        <span className="top-nav-text">{item.nameFr}</span>
      </NavLink>
    ),
  }));

  const mobileMenuItems = NAV_ITEMS.map((item) => ({
    key: item.key,
    label: (
      <span className="top-nav-mobile-item">
        <img src={item.icon} alt={item.alt} width="20" height="20" className="top-nav-mobile-icon" />
        <span className="top-nav-mobile-text">{item.nameFr}</span>
      </span>
    ),
  }));

  return (
    <Layout>
      <Header
        className={`top-navbar${isSticky ? ' top-navbar-sticky' : ''}`}
      >
        <div className="top-navbar-left">
          <Link to="/" className="top-menu-logo-link" aria-label="Go to home page">
            <img src="/mrayakLogo.png" alt="mraya9 logo" id="topMenuLogo" />
          </Link>
        </div>

        <div className="top-navbar-center">
          <Link to="/purchase" className="top-cart-chip" aria-label="Open cart summary">
            <span className="top-cart-total">{cartTotal.toFixed(2)} TND</span>
            <img
              src="https://cdn-icons-png.flaticon.com/128/1170/1170678.png"
              alt="cart"
              width="28"
              height="28"
              className="top-cart-icon"
            />
            <span className="top-cart-badge" aria-label={`${cartCount} products in cart`}>
              {cartCount}
            </span>
          </Link>
        </div>

        <div className="top-navbar-right">
          {isMobile ? (
            <Dropdown
              trigger={['click']}
              open={isMobileMenuOpen}
              onOpenChange={setIsMobileMenuOpen}
              placement="bottomRight"
              overlayClassName="top-nav-mobile-dropdown"
              menu={{
                items: mobileMenuItems,
                selectedKeys: [selectedKey],
                onClick: ({ key }) => {
                  const selectedItem = NAV_ITEMS.find((item) => item.key === key);
                  if (selectedItem) {
                    navigate(selectedItem.to);
                  }
                  setIsMobileMenuOpen(false);
                },
              }}
            >
              <button type="button" className="top-nav-mobile-trigger" aria-label="Ouvrir le menu">
                <span className="top-nav-overflow-hamburger" aria-hidden="true">☰</span>
              </button>
            </Dropdown>
          ) : (
            <Menu
              className="top-nav-menu"
              mode="horizontal"
              selectedKeys={[selectedKey]}
              items={menuItems}
            />
          )}
        </div>
      </Header>

      {isSticky && <div className="top-navbar-spacer" />}

      <Content className="page-content">
        <div className="page-content-inner">
          <Outlet context={{
            addToCart,
            updateCartItemQuantity,
            removeFromCart,
            cartItems,
            cartCount,
            cartTotal,
          }} />
        </div>
      </Content>

      <Footer style={{ backgroundColor: '#FFFDF1', marginTop: '30px' }}>
        <div className="footer-content">
          <img src="/mrayakLogoCrop.png" alt="mrayak logo" className="footer-logo" />

          <div className="footer-links">
            <a href="https://wa.me/25027984" target="_blank" rel="noreferrer" className="footer-link-circle">
              <img src="https://cdn-icons-png.flaticon.com/128/4423/4423697.png" alt="whatsapp" />
            </a>
            <a href="tel:25027984" className="footer-link-circle">
              <img src="https://cdn-icons-png.flaticon.com/128/15474/15474140.png" alt="phone" />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61580967344712"
              target="_blank"
              rel="noreferrer"
              className="footer-link-circle"
            >
              <img src="https://cdn-icons-png.flaticon.com/128/5968/5968764.png" alt="facebook" />
            </a>
          </div>

          <div>Mraya9 ©{new Date().getFullYear()} tous droits reserves</div>
        </div>
      </Footer>
    </Layout>
  );
}