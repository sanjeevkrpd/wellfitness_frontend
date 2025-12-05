import React, { useEffect } from 'react';
import { Row, Col, Card, Button, Typography, Statistic, Carousel } from 'antd';
import { Link } from 'react-router-dom';
import { 
  CalendarOutlined, 
  AppstoreOutlined, 
  TeamOutlined, 
  ArrowRightOutlined,
  CheckCircleOutlined,
  FireOutlined 
} from '@ant-design/icons';
import { useSelector, useDispatch } from 'react-redux';
import { fetchFeaturedContent } from '../redux/slices/contentSlice';
import MainLayout from '../layouts/MainLayout';

const { Title, Text, Paragraph } = Typography;
const { Meta } = Card;

const Home = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { featuredContent } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchFeaturedContent());
  }, [dispatch]);

  const features = [
    {
      icon: <AppstoreOutlined style={{ fontSize: '32px', color: '#1890ff' }} />,
      title: 'Personalized Goals',
      description: 'Set and track your wellness goals with our smart tracking system',
    },
    {
      icon: <CalendarOutlined style={{ fontSize: '32px', color: '#52c41a' }} />,
      title: 'Expert Consultations',
      description: 'Book sessions with certified nutritionists and dieticians',
    },
    {
      icon: <TeamOutlined style={{ fontSize: '32px', color: '#fa8c16' }} />,
      title: 'Community Support',
      description: 'Join a community of health-conscious individuals',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      text: 'Lost 15kg in 3 months with personalized guidance!',
      role: 'Weight Loss Journey',
    },
    {
      name: 'Michael Chen',
      text: 'The nutrition content helped me make better food choices',
      role: 'Healthy Eating',
    },
    {
      name: 'Priya Sharma',
      text: 'Expert consultations transformed my health completely',
      role: 'Diabetes Management',
    },
  ];

  return (
    <MainLayout>
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #1890ff 0%, #36cfc9 100%)',
        padding: '60px 0',
        borderRadius: '12px',
        marginBottom: '48px',
        color: 'white'
      }}>
        <div className="container">
          <Row gutter={[32, 32]} align="middle">
            <Col xs={24} md={12}>
              <Title level={1} style={{ color: 'white', marginBottom: '16px' }}>
                Start Your Health Journey This New Year
              </Title>
              <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px', marginBottom: '32px' }}>
                Transform your wellness goals into reality with personalized nutrition guidance and expert consultations.
              </Paragraph>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                {!isAuthenticated ? (
                  <>
                    <Button type="primary" size="large" style={{ background: 'white', color: '#1890ff' }}>
                      <Link to="/register">Start Free</Link>
                    </Button>
                    <Button size="large" style={{ background: 'transparent', border: '2px solid white', color: 'white' }}>
                      <Link to="/consultations" style={{ color: 'white' }}>Book Consultation</Link>
                    </Button>
                  </>
                ) : (
                  <Button type="primary" size="large">
                    <Link to="/dashboard">Go to Dashboard</Link>
                  </Button>
                )}
              </div>
            </Col>
            <Col xs={24} md={12}>
              <img 
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800" 
                alt="Healthy Lifestyle"
                style={{ width: '100%', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
              />
            </Col>
          </Row>
        </div>
      </div>

      {/* Features */}
      <div style={{ marginBottom: '48px' }}>
        <Title level={2} style={{ textAlign: 'center', marginBottom: '40px' }}>
          Why Choose Our Platform
        </Title>
        <Row gutter={[24, 24]}>
          {features.map((feature, index) => (
            <Col xs={24} md={8} key={index}>
              <Card 
                hoverable
                style={{ textAlign: 'center', height: '100%' }}
                bodyStyle={{ padding: '32px 24px' }}
              >
                <div style={{ marginBottom: '20px' }}>
                  {feature.icon}
                </div>
                <Title level={4}>{feature.title}</Title>
                <Text type="secondary">{feature.description}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Featured Content */}
      <div style={{ marginBottom: '48px' }}>
        <div className="space-between" style={{ marginBottom: '24px' }}>
          <Title level={3}>Featured Nutrition Content</Title>
          <Button type="link">
            <Link to="/content">View All <ArrowRightOutlined /></Link>
          </Button>
        </div>
        <Row gutter={[24, 24]}>
          {featuredContent.slice(0, 3).map((item) => (
            <Col xs={24} md={8} key={item._id}>
              <Card
                hoverable
                cover={
                  <img
                    alt={item.title}
                    src={item.featuredImage || 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=600'}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                }
              >
                <Meta
                  title={item.title}
                  description={
                    <>
                      <div style={{ marginBottom: '8px' }}>
                        <Text type="secondary">{item.category} • {item.estimatedReadTime} min read</Text>
                      </div>
                      <Text>{item.excerpt?.substring(0, 100)}...</Text>
                    </>
                  }
                />
                <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between' }}>
                  <Text type="secondary">{item.likes} likes</Text>
                  <Button type="link" size="small">
                    <Link to={`/content/${item._id}`}>Read More</Link>
                  </Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>

      {/* Stats */}
      <div style={{ 
        background: '#f6ffed', 
        padding: '40px', 
        borderRadius: '12px',
        marginBottom: '48px'
      }}>
        <Row gutter={[48, 24]}>
          <Col xs={12} md={6}>
            <Statistic
              title="Active Users"
              value={1500}
              prefix={<TeamOutlined />}
              suffix="+"
            />
          </Col>
          <Col xs={12} md={6}>
            <Statistic
              title="Consultations"
              value={320}
              prefix={<CalendarOutlined />}
              suffix="+"
            />
          </Col>
          <Col xs={12} md={6}>
            <Statistic
              title="Success Rate"
              value={95}
              suffix="%"
              prefix={<CheckCircleOutlined />}
            />
          </Col>
          <Col xs={12} md={6}>
            <Statistic
              title="Goals Achieved"
              value={1200}
              prefix={<FireOutlined />}
              suffix="+"
            />
          </Col>
        </Row>
      </div>

      {/* CTA Section */}
      <div style={{ 
        background: '#f0f5ff', 
        padding: '60px 40px', 
        borderRadius: '12px',
        textAlign: 'center'
      }}>
        <Title level={2}>Ready for a Healthier You?</Title>
        <Paragraph style={{ fontSize: '18px', marginBottom: '32px' }}>
          Join thousands of people who have transformed their health with our platform
        </Paragraph>
        <Button type="primary" size="large">
          <Link to={isAuthenticated ? "/dashboard" : "/register"}>
            {isAuthenticated ? "Track Your Progress" : "Join Now - It's Free"}
          </Link>
        </Button>
      </div>
    </MainLayout>
  );
};

export default Home;