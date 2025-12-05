import React from 'react';
import { Layout, Row, Col } from 'antd';
import Header from './Header';
import Footer from './Footer';

const { Content } = Layout;

const MainLayout = ({ children }) => {
  return (
    <Layout className="layout">
      <Header />
      <Content style={{ padding: '0 50px', marginTop: 64 }}>
        <div style={{ padding: '24px 0', minHeight: 'calc(100vh - 140px)' }}>
          {children}
        </div>
      </Content>
      <Footer />
    </Layout>
  );
};

export default MainLayout;