import 'antd/dist/antd.css'
import './App.css'

import { Breadcrumb, Layout, Menu } from 'antd';
const { Header, Content, Footer } = Layout;
const items = Array.from({ length: 4 }).map((_, index) => ({
  key: index + 1,
  label: `nav${index}`,
}));

import { Carousel } from 'antd';
const contentStyle = {
  margin: 0,
  height: '160px',
  color: '#562F00',
  lineHeight: '160px',
  textAlign: 'center',
  background: '#FFFDF1',
  borderRadius: '15px'
};

function App() {
  return (
    <>
      <Layout>
      <Header style={{ display: 'flex', alignItems: 'center', background: '#FFFDF1' }}>
        <a href="" className="top-menu-logo-link">
          <img src="mrayakLogo.png" alt="mraya9-Logo" id='topMenuLogo'/>
        </a>
        <Menu
          theme="light"
          mode="horizontal"
          defaultSelectedKeys={['2']}
          items={items}
          style={{ marginLeft: 'auto', background: 'transparent' }}
        />
      </Header>
      <Content className="page-content">
        <div className="page-content-inner">
          <Breadcrumb
            style={{ margin: '16px 0' }}
            items={[{ title: 'Home' }, { title: 'List' }, { title: 'App' }]}
          />
          <div
            style={{
              minHeight: 280,
              padding: 24,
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
          <br /><br /><br />
          <br /><br /><br />
          <br /><br /><br />
          <br /><br /><br />

          </div>
        </div>
      </Content>
      <Footer style={{ textAlign: 'center', backgroundColor: '#FFFDF1' }}>
        Mraya9 ©{new Date().getFullYear()} tous droits réservées
      </Footer>
    </Layout>
    </>
  )
}

export default App