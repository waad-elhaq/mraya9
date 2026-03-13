import { useEffect, useState } from 'react'
import 'antd/dist/reset.css'
import './App.css'
import { FloatButton, Alert, Card, Flex, Button, ConfigProvider, Space } from 'antd';
import { createStyles } from 'antd-style';

const useStyle = createStyles(({ prefixCls, css }) => ({
  linearGradientButton: css`
    &.${prefixCls}-btn-primary:not([disabled]):not(.${prefixCls}-btn-dangerous) {
      > span {
        position: relative;
      }

      &::before {
        content: '';
        background: linear-gradient(135deg, #562f00 0%, #FF9644 55%, #ff6644 100%);
        background-size: 200% 200%;
        background-position: 0% 50%;
        position: absolute;
        inset: -1px;
        opacity: 1;
        transition: background-position 0.55s ease 0.08s, filter 0.55s ease 0.08s, transform 0.55s ease 0.08s;
        border-radius: inherit;
      }

      &:hover::before {
        background-position: 100% 50%;
        filter: saturate(1.08) brightness(1.03);
        transform: scale(1.01);
      }
    }
  `,
}));

const actions = [
  <img key="show" src="https://cdn-icons-png.flaticon.com/128/709/709612.png" alt="show" width="22" height="22" />,
  <img key="buy" src="https://cdn-icons-png.flaticon.com/128/2420/2420157.png" alt="buy" width="22" height="22" />
];

import { Breadcrumb, Layout, Menu } from 'antd';
const { Header, Content, Footer } = Layout;
const items = [
  {
    key: '1',
    label: <img src="https://cdn-icons-png.flaticon.com/128/15399/15399571.png" alt="nav-1" width="35" />,
  },
  {
    key: '2',
    label: <img src="https://cdn-icons-png.flaticon.com/128/2420/2420157.png" alt="nav-2" width="35" />,
  },
];

import { Carousel } from 'antd';
const contentStyle = {
  fontSize: '50px',
  margin: 0,
  height: '260px',
  color: '#562F00',
  lineHeight: '260px',
  textAlign: 'center',
  background: '#FFFDF1',
  borderRadius: '15px'
};

function App() {
  const { styles } = useStyle();
  const [loading, setLoading] = useState(true)
  const [bestSellers, setBestSellers] = useState([])
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const loadBestSellers = async () => {
      try {
        setLoading(true)
        setLoadError('')

        const response = await fetch('/bestSellers.json', { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`)
        }

        const data = await response.json()
        if (!Array.isArray(data)) {
          throw new Error('Invalid data format')
        }

        setBestSellers(data)
      } catch (error) {
        if (error.name !== 'AbortError') {
          setLoadError('Impossible de charger les best sellers pour le moment.')
        }
      } finally {
        setLoading(false)
      }
    }

    loadBestSellers()

    return () => controller.abort()
  }, [])

  return (
    <>
      <Layout>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#FFFDF1', paddingInlineEnd: 12 }}>
        <a href="" className="top-menu-logo-link">
          <img src="mrayakLogo.png" alt="mraya9-Logo" id='topMenuLogo'/>
        </a>
        <Menu
          theme="light"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items}
          style={{ marginLeft: 'auto', background: 'transparent', display: 'flex', gap: 14 }}
        />
      </Header>
      <Content className="page-content">
        <div className="page-content-inner">
          <div
            style={{
              minHeight: 280,
            }}
          >


          <img src="mrayakLogoCrop.png" alt="mrayakLogo" id='mrayakLogoBody'/>
          <Carousel autoplay={{ dotDuration: true }} autoplaySpeed={2500}>
            <div>
              <h3 style={contentStyle}>Offre exceptionnel</h3>
            </div>
            <div>
              <h3 style={contentStyle}>Welcome to Mraya9 !</h3>
            </div>
          </Carousel>

          <center className='bestSellersTitle'>Nos Best Sellers</center>

          <Flex gap={50} justify="center" align="stretch" wrap style={{ width: '100%' }}>
            {loadError && (
              <Alert
                message={loadError}
                type="error"
                showIcon
                style={{ width: '100%', maxWidth: 500 }}
              />
            )}

            {(loading ? [{ id: 's1' }, { id: 's2' }] : bestSellers).map((item) => (
              <Card
                key={item.id}
                className="product-card"
                loading={loading}
                actions={actions}
                cover={
                  !loading && (
                    <img
                      className="product-card-image"
                      src={item.image || item.avatar}
                      alt={item.title}
                    />
                  )
                }
                style={{
                  flex: '1 1 min(80vw, 300px)',
                  maxWidth: 'min(80vw, 300px)'
                }}
              >
                <Card.Meta
                  title={loading ? 'Chargement...' : item.title}
                  description={
                    loading
                      ? 'Chargement du produit...'
                      : <span style={{ color: '#1f9d55', fontSize: '30px' }}>{item.price}</span>
                  }
                />
              </Card>
            ))}

            {!loading && !loadError && bestSellers.length === 0 && (
              <Alert
                message="Aucun produit best seller disponible."
                type="info"
                showIcon
                style={{ width: '100%', maxWidth: 500 }}
              />
            )}
          </Flex>

          <div style={{ display: 'flex', justifyContent: 'center', margin: '40px 0' }}>
            <ConfigProvider
              button={{
                className: styles.linearGradientButton,
              }}
            >
              <Space>
                <Button type="primary" size="large" icon={<img src="https://cdn-icons-png.flaticon.com/128/11519/11519985.png" style={{marginRight: '10px', width: '23px'}}/>} style={{width: '40vw'}}>
                  Découvrez nos produits
                </Button>
              </Space>
            </ConfigProvider>
          </div>

          <FloatButton.Group
            trigger="hover"
            type="primary"
            icon={<img src="https://cdn-icons-png.flaticon.com/512/3674/3674572.png" width="70%"/>}
          >
            <FloatButton icon={<img src="https://cdn-icons-png.flaticon.com/128/4423/4423697.png " width="70%" onClick={() => window.open('https://wa.me/25027984', '_blank')}/>}/>
            <FloatButton icon={<img src="https://cdn-icons-png.flaticon.com/128/15474/15474140.png " width="70%" onClick={() => window.location.href='tel:25027984'}/>} />
          </FloatButton.Group>
        
          </div>
        </div>
      </Content>
      <Footer style={{ backgroundColor: '#FFFDF1' }}>
        <div className="footer-content">
          <img src="mrayakLogoCrop.png" alt="mrayak-logo" className="footer-logo" />

          <div className="footer-links">
            <a href="https://wa.me/25027984" target="_blank" rel="noreferrer" className="footer-link-circle">
              <img src="https://cdn-icons-png.flaticon.com/128/4423/4423697.png" alt="whatsapp" />
            </a>
            <a href="tel:25027984" className="footer-link-circle">
              <img src="https://cdn-icons-png.flaticon.com/128/15474/15474140.png" alt="phone" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61580967344712" target="_blank" rel="noreferrer" className="footer-link-circle">
              <img src="https://cdn-icons-png.flaticon.com/128/5968/5968764.png" alt="instagram" />
            </a>
          </div>

          <div>Mraya9 ©{new Date().getFullYear()} tous droits réservées</div>
        </div>
      </Footer>
    </Layout>
    </>
  )
}

export default App