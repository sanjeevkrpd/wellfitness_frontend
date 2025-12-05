import React from 'react';
import { Layout, Row, Col, Typography } from 'antd';
import { HeartOutlined } from '@ant-design/icons';

const { Footer: AntFooter } = Layout;
const { Text, Link } = Typography;

const Footer = () => {
  return (
    <AntFooter style={{ textAlign: 'center', background: '#f0f2f5' }}>
      <div className="container">
        <Row gutter={[16, 16]}>
          <Col xs={24} md={8}>
            <Text strong style={{ fontSize: '16px' }}>
              Wellness Platform
            </Text>
            <div style={{ marginTop: '8px' }}>
              <Text type="secondary">
                Your health and wellness journey starts here
              </Text>
            </div>
          </Col>
          
          <Col xs={24} md={8}>
            <Text strong>Quick Links</Text>
            <div style={{ marginTop: '8px' }}>
              <div>
                <Link href="/content" style={{ color: '#666' }}>Nutrition Content</Link>
              </div>
              <div>
                <Link href="/consultations" style={{ color: '#666' }}>Book Consultation</Link>
              </div>
              <div>
                <Link href="/dashboard" style={{ color: '#666' }}>Dashboard</Link>
              </div>
            </div>
          </Col>
          
          <Col xs={24} md={8}>
            <Text strong>Contact</Text>
            <div style={{ marginTop: '8px' }}>
              <div>
                <Text type="secondary">Email: support@wellness.com</Text>
              </div>
              <div>
                <Text type="secondary">Phone: +91 9876543210</Text>
              </div>
            </div>
          </Col>
        </Row>
        
        <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid #ddd' }}>
          <Text type="secondary">
            Made with <HeartOutlined style={{ color: '#ff4d4f' }} /> for a healthier you • © 2024 Wellness Platform
          </Text>
        </div>
      </div>
    </AntFooter>
  );
};

export default Footer;