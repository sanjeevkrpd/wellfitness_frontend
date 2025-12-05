import React, { useEffect, useState } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Button, 
  Tag, 
  Avatar, 
  Divider, 
  Space, 
  Breadcrumb,
  Skeleton,
  Alert
} from 'antd';
import { 
  LeftOutlined, 
  LikeOutlined, 
  EyeOutlined, 
  ClockCircleOutlined, 
  UserOutlined,
  ShareAltOutlined,
  BookOutlined,
  CalendarOutlined
} from '@ant-design/icons';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContentById, likeContent, clearCurrentContent } from '../redux/slices/contentSlice';
import MainLayout from '../layouts/MainLayout';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;

const ContentDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentContent, isLoading } = useSelector((state) => state.content);
  const [isLiked, setIsLiked] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(fetchContentById(id));
    }
    return () => {
      dispatch(clearCurrentContent());
    };
  }, [id, dispatch]);

  useEffect(() => {
    if (currentContent) {
      document.title = `${currentContent.title} | Wellness Platform`;
    }
  }, [currentContent]);

  const handleLike = () => {
    if (currentContent && !isLiked) {
      dispatch(likeContent(currentContent._id));
      setIsLiked(true);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: currentContent?.title,
        text: currentContent?.excerpt,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (isLoading) {
    return (
      <MainLayout>
        <div className="container" style={{ padding: '24px 0' }}>
          <Skeleton active paragraph={{ rows: 10 }} />
        </div>
      </MainLayout>
    );
  }

  if (!currentContent) {
    return (
      <MainLayout>
        <div className="container" style={{ padding: '48px 0', textAlign: 'center' }}>
          <Alert
            message="Content Not Found"
            description="The article you're looking for doesn't exist or has been removed."
            type="error"
            showIcon
            style={{ marginBottom: 24 }}
          />
          <Link to="/content">
            <Button type="primary" icon={<LeftOutlined />}>
              Back to Content
            </Button>
          </Link>
        </div>
      </MainLayout>
    );
  }

  const relatedTags = currentContent.tags || [];

  return (
    <MainLayout>
      <div className="container" style={{ padding: '24px 0' }}>
        {/* Breadcrumb */}
        <Breadcrumb style={{ marginBottom: 24 }}>
          <Breadcrumb.Item>
            <Link to="/">Home</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            <Link to="/content">Content</Link>
          </Breadcrumb.Item>
          <Breadcrumb.Item>
            {currentContent.category}
          </Breadcrumb.Item>
        </Breadcrumb>

        {/* Back Button */}
        <Button 
          type="link" 
          icon={<LeftOutlined />} 
          onClick={() => navigate('/content')}
          style={{ marginBottom: 24 }}
        >
          Back to Content
        </Button>

        {/* Article Header */}
        <Card 
          style={{ marginBottom: 32, border: 'none' }}
          bodyStyle={{ padding: 0 }}
        >
          <div style={{ marginBottom: 24 }}>
            <Tag color="blue" style={{ fontSize: '14px', padding: '4px 12px' }}>
              {currentContent.category.toUpperCase()}
            </Tag>
            {currentContent.isFeatured && (
              <Tag color="red" style={{ marginLeft: 8, fontSize: '14px', padding: '4px 12px' }}>
                FEATURED
              </Tag>
            )}
          </div>

          <Title level={1} style={{ marginBottom: 16 }}>
            {currentContent.title}
          </Title>

          <Paragraph style={{ fontSize: '18px', color: '#666', marginBottom: 24 }}>
            {currentContent.excerpt}
          </Paragraph>

          <Row gutter={[16, 16]} align="middle" style={{ marginBottom: 24 }}>
            <Col flex="auto">
              <Space size="middle">
                <Avatar icon={<UserOutlined />} />
                <div>
                  <Text strong>{currentContent.author}</Text>
                  <div>
                    <Space size="small">
                      <CalendarOutlined />
                      <Text type="secondary">
                        {dayjs(currentContent.createdAt).format('MMMM D, YYYY')}
                      </Text>
                      <Divider type="vertical" />
                      <ClockCircleOutlined />
                      <Text type="secondary">
                        {currentContent.estimatedReadTime} min read
                      </Text>
                    </Space>
                  </div>
                </div>
              </Space>
            </Col>
            <Col>
              <Space>
                <Button 
                  type={isLiked ? 'primary' : 'default'} 
                  icon={<LikeOutlined />}
                  onClick={handleLike}
                >
                  {isLiked ? 'Liked' : 'Like'} ({currentContent.likes})
                </Button>
                <Button 
                  icon={<ShareAltOutlined />}
                  onClick={handleShare}
                >
                  Share
                </Button>
              </Space>
            </Col>
          </Row>

          {/* Featured Image */}
          <div style={{ marginBottom: 32, borderRadius: '12px', overflow: 'hidden' }}>
            <img
              src={currentContent.featuredImage || 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=1200'}
              alt={currentContent.title}
              style={{ width: '100%', height: '400px', objectFit: 'cover' }}
            />
          </div>
        </Card>

        {/* Article Content */}
        <Row gutter={[32, 32]}>
          <Col xs={24} lg={16}>
            <Card style={{ marginBottom: 32 }}>
              <div 
                style={{ 
                  fontSize: '16px', 
                  lineHeight: '1.8',
                  color: '#333'
                }}
                dangerouslySetInnerHTML={{ __html: currentContent.content }}
              />
            </Card>

            {/* Tags */}
            <Card title="Tags" style={{ marginBottom: 32 }}>
              <Space wrap>
                {relatedTags.map((tag, index) => (
                  <Tag key={index} color="blue" style={{ fontSize: '14px', padding: '4px 12px' }}>
                    {tag}
                  </Tag>
                ))}
              </Space>
            </Card>

            {/* Actions */}
            <Card>
              <Row gutter={[16, 16]}>
                <Col xs={24} sm={8}>
                  <Button 
                    block 
                    type={isLiked ? 'primary' : 'default'} 
                    icon={<LikeOutlined />}
                    onClick={handleLike}
                  >
                    {isLiked ? 'Liked' : 'Like'} ({currentContent.likes})
                  </Button>
                </Col>
                <Col xs={24} sm={8}>
                  <Button 
                    block 
                    icon={<ShareAltOutlined />}
                    onClick={handleShare}
                  >
                    Share Article
                  </Button>
                </Col>
                <Col xs={24} sm={8}>
                  <Link to="/consultations">
                    <Button block type="primary">
                      <BookOutlined /> Book Consultation
                    </Button>
                  </Link>
                </Col>
              </Row>
            </Card>
          </Col>

          {/* Sidebar */}
          <Col xs={24} lg={8}>
            {/* Stats Card */}
            <Card title="Article Stats" style={{ marginBottom: 24 }}>
              <Space direction="vertical" style={{ width: '100%' }}>
                <div className="space-between">
                  <Text>Views</Text>
                  <Text strong>
                    <EyeOutlined style={{ marginRight: 8 }} />
                    {currentContent.views}
                  </Text>
                </div>
                <Divider style={{ margin: '12px 0' }} />
                <div className="space-between">
                  <Text>Likes</Text>
                  <Text strong>
                    <LikeOutlined style={{ marginRight: 8 }} />
                    {currentContent.likes}
                  </Text>
                </div>
                <Divider style={{ margin: '12px 0' }} />
                <div className="space-between">
                  <Text>Read Time</Text>
                  <Text strong>
                    <ClockCircleOutlined style={{ marginRight: 8 }} />
                    {currentContent.estimatedReadTime} min
                  </Text>
                </div>
              </Space>
            </Card>

            {/* Author Info */}
            <Card title="About the Author" style={{ marginBottom: 24 }}>
              <Space direction="vertical" align="center" style={{ width: '100%', textAlign: 'center' }}>
                <Avatar size={64} icon={<UserOutlined />} />
                <Title level={5} style={{ marginTop: 12, marginBottom: 0 }}>
                  {currentContent.author}
                </Title>
                <Text type="secondary">Certified Nutritionist</Text>
                <Paragraph type="secondary" style={{ marginTop: 8 }}>
                  {currentContent.author} is a certified nutritionist with over 10 years of experience in health and wellness coaching.
                </Paragraph>
                <Link to="/consultations">
                  <Button type="link">Book Consultation</Button>
                </Link>
              </Space>
            </Card>

            {/* Related Tags */}
            <Card title="Related Topics">
              <Space wrap>
                {relatedTags.slice(0, 8).map((tag, index) => (
                  <Link key={index} to={`/content?tag=${tag}`}>
                    <Tag style={{ cursor: 'pointer' }}>{tag}</Tag>
                  </Link>
                ))}
              </Space>
            </Card>
          </Col>
        </Row>

        {/* Call to Action */}
        <Card 
          style={{ 
            marginTop: 32, 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            textAlign: 'center'
          }}
        >
          <Title level={3} style={{ color: 'white', marginBottom: 16 }}>
            Ready to Transform Your Health?
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: '16px', marginBottom: 24 }}>
            Book a consultation with our certified nutritionists for personalized guidance.
          </Paragraph>
          <Link to="/consultations">
            <Button type="primary" size="large" style={{ background: 'white', color: '#667eea' }}>
              Book Free Consultation
            </Button>
          </Link>
        </Card>
      </div>
    </MainLayout>
  );
};

export default ContentDetail;