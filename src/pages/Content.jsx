import React, { useState, useEffect } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Input, 
  Select, 
  Button, 
  Tag, 
  Pagination, 
  Empty,
  Spin,
  Space,
  Divider
} from 'antd';
import { 
  SearchOutlined, 
  FilterOutlined,
  FireOutlined,
  ReadOutlined,
  LikeOutlined,
  EyeOutlined,
  ClockCircleOutlined 
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchContent, likeContent } from '../redux/slices/contentSlice';
import MainLayout from '../layouts/MainLayout';

const { Title, Text, Paragraph } = Typography;
const { Search } = Input;
const { Option } = Select;

const Content = () => {
  const dispatch = useDispatch();
  const { content, total, pages, currentPage, isLoading, featuredContent } = useSelector((state) => state.content);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const params = {
      page,
      limit: 9,
      ...(searchQuery && { search: searchQuery }),
      ...(selectedCategory !== 'all' && { category: selectedCategory }),
      ...(selectedTag !== 'all' && { tag: selectedTag }),
    };
    dispatch(fetchContent(params));
  }, [dispatch, page, searchQuery, selectedCategory, selectedTag]);

  const handleSearch = (value) => {
    setSearchQuery(value);
    setPage(1);
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setPage(1);
  };

  const handleTagChange = (value) => {
    setSelectedTag(value);
    setPage(1);
  };

  const handleLike = (id) => {
    dispatch(likeContent(id));
  };

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'article', label: 'Articles' },
    { value: 'recipe', label: 'Recipes' },
    { value: 'tip', label: 'Tips' },
    { value: 'news', label: 'News' },
    { value: 'research', label: 'Research' },
  ];

  const tags = [
    { value: 'all', label: 'All Tags' },
    { value: 'weight-loss', label: 'Weight Loss', color: 'magenta' },
    { value: 'healthy-eating', label: 'Healthy Eating', color: 'green' },
    { value: 'exercise', label: 'Exercise', color: 'blue' },
    { value: 'meal-prep', label: 'Meal Prep', color: 'orange' },
    { value: 'superfoods', label: 'Superfoods', color: 'purple' },
    { value: 'detox', label: 'Detox', color: 'cyan' },
    { value: 'immunity', label: 'Immunity', color: 'red' },
    { value: 'gut-health', label: 'Gut Health', color: 'volcano' },
    { value: 'mental-health', label: 'Mental Health', color: 'geekblue' },
  ];

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'article':
        return <ReadOutlined style={{ color: '#1890ff' }} />;
      case 'recipe':
        return <FireOutlined style={{ color: '#fa8c16' }} />;
      case 'tip':
        return <ClockCircleOutlined style={{ color: '#52c41a' }} />;
      default:
        return <ReadOutlined />;
    }
  };

  return (
    <MainLayout>
      {/* Hero Section */}
      <div style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        padding: '48px 0',
        borderRadius: '12px',
        marginBottom: '48px',
        color: 'white',
        textAlign: 'center'
      }}>
        <div className="container">
          <Title level={1} style={{ color: 'white', marginBottom: '16px' }}>
            Nutrition & Wellness Content
          </Title>
          <Paragraph style={{ color: 'rgba(255,255,255,0.9)', fontSize: '18px', maxWidth: '600px', margin: '0 auto' }}>
            Explore expert articles, healthy recipes, and wellness tips to support your health journey
          </Paragraph>
        </div>
      </div>

      {/* Search and Filters */}
      <Card style={{ marginBottom: 32 }}>
        <Row gutter={[16, 16]} align="middle">
          <Col xs={24} md={8}>
            <Search
              placeholder="Search content..."
              enterButton={<SearchOutlined />}
              size="large"
              onSearch={handleSearch}
              allowClear
            />
          </Col>
          <Col xs={12} md={4}>
            <Select
              value={selectedCategory}
              onChange={handleCategoryChange}
              style={{ width: '100%' }}
              size="large"
            >
              {categories.map(category => (
                <Option key={category.value} value={category.value}>
                  {category.label}
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={12} md={4}>
            <Select
              value={selectedTag}
              onChange={handleTagChange}
              style={{ width: '100%' }}
              size="large"
            >
              {tags.map(tag => (
                <Option key={tag.value} value={tag.value}>
                  <Tag color={tag.color || 'default'} style={{ marginRight: 4 }}>
                    {tag.label}
                  </Tag>
                </Option>
              ))}
            </Select>
          </Col>
          <Col xs={24} md={8} style={{ textAlign: 'right' }}>
            <Text type="secondary">
              {total} articles found
            </Text>
          </Col>
        </Row>
      </Card>

      {/* Featured Content */}
      {featuredContent.length > 0 && page === 1 && (
        <div style={{ marginBottom: 32 }}>
          <Title level={3} style={{ marginBottom: 16 }}>
            <FireOutlined style={{ marginRight: 8, color: '#fa8c16' }} />
            Featured Content
          </Title>
          <Row gutter={[24, 24]}>
            {featuredContent.slice(0, 3).map((item) => (
              <Col xs={24} md={8} key={item._id}>
                <Card
                  hoverable
                  cover={
                    <img
                      alt={item.title}
                      src={item.featuredImage || 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w-600'}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                  }
                >
                  <Card.Meta
                    title={
                      <div className="space-between">
                        <Text strong>{item.title}</Text>
                        <Tag color="red">Featured</Tag>
                      </div>
                    }
                    description={
                      <>
                        <div style={{ marginBottom: 8 }}>
                          <Space>
                            {getCategoryIcon(item.category)}
                            <Text type="secondary">{item.category}</Text>
                            <Divider type="vertical" />
                            <ClockCircleOutlined />
                            <Text type="secondary">{item.estimatedReadTime} min</Text>
                          </Space>
                        </div>
                        <Paragraph type="secondary">
                          {item.excerpt?.substring(0, 100)}...
                        </Paragraph>
                        <div className="space-between" style={{ marginTop: 16 }}>
                          <Space>
                            <Button 
                              type="text" 
                              size="small" 
                              icon={<LikeOutlined />}
                              onClick={() => handleLike(item._id)}
                            >
                              {item.likes}
                            </Button>
                            <Button type="text" size="small" icon={<EyeOutlined />}>
                              {item.views}
                            </Button>
                          </Space>
                          <Link to={`/content/${item._id}`}>
                            <Button type="link">Read More</Button>
                          </Link>
                        </div>
                      </>
                    }
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}

      {/* Content Grid */}
      <div style={{ marginBottom: 32 }}>
        {isLoading ? (
          <div style={{ textAlign: 'center', padding: 48 }}>
            <Spin size="large" />
          </div>
        ) : content.length > 0 ? (
          <>
            <Row gutter={[24, 24]}>
              {content.map((item) => (
                <Col xs={24} sm={12} md={8} key={item._id}>
                  <Card
                    hoverable
                    cover={
                      <img
                        alt={item.title}
                        src={item.featuredImage || 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400'}
                        style={{ height: '180px', objectFit: 'cover' }}
                      />
                    }
                  >
                    <Card.Meta
                      title={
                        <div>
                          <div style={{ marginBottom: 8 }}>
                            <Tag color="blue">{item.category}</Tag>
                          </div>
                          <Text strong style={{ fontSize: '16px' }}>
                            {item.title.substring(0, 60)}
                            {item.title.length > 60 ? '...' : ''}
                          </Text>
                        </div>
                      }
                      description={
                        <>
                          <div style={{ marginBottom: 12 }}>
                            <Paragraph type="secondary">
                              {item.excerpt?.substring(0, 80)}...
                            </Paragraph>
                          </div>
                          <div className="space-between">
                            <Space>
                              <div>
                                <ClockCircleOutlined style={{ marginRight: 4 }} />
                                <Text type="secondary">{item.estimatedReadTime} min</Text>
                              </div>
                              {item.tags?.slice(0, 2).map((tag, index) => {
                                const tagConfig = tags.find(t => t.value === tag);
                                return (
                                  <Tag key={index} color={tagConfig?.color || 'default'} size="small">
                                    {tagConfig?.label || tag}
                                  </Tag>
                                );
                              })}
                            </Space>
                            <Space>
                              <Button 
                                type="text" 
                                size="small" 
                                icon={<LikeOutlined />}
                                onClick={() => handleLike(item._id)}
                              >
                                {item.likes}
                              </Button>
                            </Space>
                          </div>
                        </>
                      }
                    />
                    <div style={{ marginTop: 16, textAlign: 'center' }}>
                      <Link to={`/content/${item._id}`}>
                        <Button type="primary" block>
                          Read Article
                        </Button>
                      </Link>
                    </div>
                  </Card>
                </Col>
              ))}
            </Row>

            {/* Pagination */}
            {pages > 1 && (
              <div style={{ textAlign: 'center', marginTop: 32 }}>
                <Pagination
                  current={page}
                  total={total}
                  pageSize={9}
                  onChange={setPage}
                  showSizeChanger={false}
                  showTotal={(total, range) => 
                    `${range[0]}-${range[1]} of ${total} items`
                  }
                />
              </div>
            )}
          </>
        ) : (
          <Empty
            description={
              <div>
                <Title level={4}>No content found</Title>
                <Text type="secondary">
                  Try different search terms or filters
                </Text>
              </div>
            }
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            style={{ padding: 48 }}
          >
            <Button 
              type="primary" 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedTag('all');
                setPage(1);
              }}
            >
              Clear Filters
            </Button>
          </Empty>
        )}
      </div>

      {/* Categories Section */}
      <Card title="Browse by Category" style={{ marginBottom: 32 }}>
        <Row gutter={[16, 16]}>
          {categories.slice(1).map((category) => (
            <Col xs={12} md={4} key={category.value}>
              <Card
                hoverable
                style={{ textAlign: 'center', padding: '16px 8px' }}
                onClick={() => handleCategoryChange(category.value)}
              >
                <div style={{ fontSize: '24px', marginBottom: 8 }}>
                  {getCategoryIcon(category.value)}
                </div>
                <Text strong>{category.label}</Text>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>
    </MainLayout>
  );
};

export default Content;