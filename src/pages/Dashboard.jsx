import React, { useEffect } from 'react';
import { Row, Col, Card, Statistic, Progress, Typography, Button, List, Avatar, Tag } from 'antd';
import { 
  CalendarOutlined, 
  FireOutlined, 
  TrophyOutlined, 
  UserOutlined,
  ArrowUpOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ArrowRightOutlined
} from '@ant-design/icons';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchConsultations } from '../redux/slices/consultationSlice';
import { fetchGoals, fetchGoalStats } from '../redux/slices/goalSlice';
import { fetchContent } from '../redux/slices/contentSlice';
import MainLayout from '../layouts/MainLayout';

const { Title, Text, Paragraph } = Typography;

const Dashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { consultations, isLoading: consultationsLoading } = useSelector((state) => state.consultations);
  const { goals, stats, isLoading: goalsLoading } = useSelector((state) => state.goals);
  const { content, isLoading: contentLoading } = useSelector((state) => state.content);

  useEffect(() => {
    dispatch(fetchConsultations());
    dispatch(fetchGoals());
    dispatch(fetchGoalStats());
    dispatch(fetchContent({ page: 1, limit: 4 }));
  }, [dispatch]);

  // Get upcoming consultations
  const upcomingConsultations = consultations
    .filter(c => c.status === 'confirmed' || c.status === 'pending')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  // Get active goals
  const activeGoals = goals.filter(g => g.status === 'active').slice(0, 4);

  // Calculate overall progress
  const overallProgress = stats?.averageProgress || 0;

  const statCards = [
    {
      title: 'Active Goals',
      value: activeGoals.length,
      icon: <TrophyOutlined style={{ color: '#1890ff', fontSize: '24px' }} />,
      color: '#1890ff',
      link: '/goals',
    },
    {
      title: 'Upcoming Consultations',
      value: upcomingConsultations.length,
      icon: <CalendarOutlined style={{ color: '#52c41a', fontSize: '24px' }} />,
      color: '#52c41a',
      link: '/consultations',
    },
    {
      title: 'Content Viewed',
      value: '12',
      icon: <FireOutlined style={{ color: '#fa8c16', fontSize: '24px' }} />,
      color: '#fa8c16',
      link: '/content',
    },
    {
      title: 'Overall Progress',
      value: `${overallProgress}%`,
      icon: <UserOutlined style={{ color: '#722ed1', fontSize: '24px' }} />,
      color: '#722ed1',
      progress: true,
    },
  ];

  const getGoalColor = (progress) => {
    if (progress >= 75) return 'success';
    if (progress >= 50) return 'processing';
    if (progress >= 25) return 'warning';
    return 'error';
  };

  return (
    <MainLayout>
      {/* Welcome Section */}
      <div style={{ marginBottom: 32 }}>
        <Title level={2}>Welcome back, {user?.name}! 👋</Title>
        <Paragraph type="secondary">
          Track your health journey and stay motivated with personalized insights.
        </Paragraph>
      </div>

      {/* Stats Cards */}
      <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
        {statCards.map((stat, index) => (
          <Col xs={24} sm={12} md={6} key={index}>
            <Card hoverable>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div>
                  <Statistic
                    title={stat.title}
                    value={stat.value}
                    valueStyle={{ color: stat.color, fontSize: '28px' }}
                  />
                  {stat.progress && (
                    <div style={{ marginTop: 8 }}>
                      <Progress percent={overallProgress} size="small" showInfo={false} />
                    </div>
                  )}
                </div>
                <div style={{ fontSize: '32px' }}>
                  {stat.icon}
                </div>
              </div>
              {stat.link && (
                <div style={{ marginTop: 16, textAlign: 'right' }}>
                  <Link to={stat.link}>
                    <Button type="link" size="small">
                      View Details <ArrowRightOutlined />
                    </Button>
                  </Link>
                </div>
              )}
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[24, 24]}>
        {/* Active Goals */}
        <Col xs={24} lg={12}>
          <Card 
            title={
              <div className="space-between">
                <Title level={4} style={{ margin: 0 }}>Active Goals</Title>
                <Link to="/goals">
                  <Button type="link" size="small">View All</Button>
                </Link>
              </div>
            }
            loading={goalsLoading}
          >
            <List
              dataSource={activeGoals}
              renderItem={(goal) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar 
                        style={{ 
                          backgroundColor: getGoalColor(goal.progress) === 'success' ? '#52c41a' : 
                                         getGoalColor(goal.progress) === 'processing' ? '#1890ff' : 
                                         getGoalColor(goal.progress) === 'warning' ? '#fa8c16' : '#f5222d' 
                        }}
                        icon={<TrophyOutlined />}
                      />
                    }
                    title={<Text strong>{goal.title}</Text>}
                    description={
                      <>
                        <div style={{ marginBottom: 8 }}>
                          <Tag color={getGoalColor(goal.progress)}>
                            {goal.category}
                          </Tag>
                          <Text type="secondary" style={{ marginLeft: 8 }}>
                            {goal.currentValue}/{goal.targetValue} {goal.unit}
                          </Text>
                        </div>
                        <Progress 
                          percent={goal.progress} 
                          size="small" 
                          status={getGoalColor(goal.progress)}
                        />
                      </>
                    }
                  />
                </List.Item>
              )}
              locale={{ emptyText: 'No active goals. Create one to get started!' }}
            />
            {activeGoals.length === 0 && (
              <div style={{ textAlign: 'center', padding: 24 }}>
                <Link to="/goals">
                  <Button type="primary">Create Your First Goal</Button>
                </Link>
              </div>
            )}
          </Card>
        </Col>

        {/* Upcoming Consultations */}
        <Col xs={24} lg={12}>
          <Card 
            title={
              <div className="space-between">
                <Title level={4} style={{ margin: 0 }}>Upcoming Consultations</Title>
                <Link to="/consultations">
                  <Button type="link" size="small">View All</Button>
                </Link>
              </div>
            }
            loading={consultationsLoading}
          >
            <List
              dataSource={upcomingConsultations}
              renderItem={(consultation) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={
                      <Avatar 
                        style={{ backgroundColor: consultation.status === 'confirmed' ? '#52c41a' : '#fa8c16' }}
                        icon={consultation.status === 'confirmed' ? <CheckCircleOutlined /> : <ClockCircleOutlined />}
                      />
                    }
                    title={
                      <div className="space-between">
                        <Text strong>Consultation with {consultation.dietician}</Text>
                        <Tag color={consultation.status === 'confirmed' ? 'success' : 'warning'}>
                          {consultation.status}
                        </Tag>
                      </div>
                    }
                    description={
                      <>
                        <div>
                          <Text type="secondary">
                            {new Date(consultation.date).toLocaleDateString()} • {consultation.timeSlot}
                          </Text>
                        </div>
                        <div style={{ marginTop: 4 }}>
                          <Text type="secondary">{consultation.type}</Text>
                        </div>
                      </>
                    }
                  />
                </List.Item>
              )}
              locale={{ emptyText: 'No upcoming consultations. Book one now!' }}
            />
            {upcomingConsultations.length === 0 && (
              <div style={{ textAlign: 'center', padding: 24 }}>
                <Link to="/consultations">
                  <Button type="primary">Book a Consultation</Button>
                </Link>
              </div>
            )}
          </Card>
        </Col>

        {/* Recommended Content */}
        <Col xs={24}>
          <Card 
            title={
              <div className="space-between">
                <Title level={4} style={{ margin: 0 }}>Recommended for You</Title>
                <Link to="/content">
                  <Button type="link" size="small">View All</Button>
                </Link>
              </div>
            }
            loading={contentLoading}
          >
            <Row gutter={[24, 24]}>
              {content.slice(0, 4).map((item) => (
                <Col xs={24} sm={12} md={6} key={item._id}>
                  <Card
                    hoverable
                    cover={
                      <img
                        alt={item.title}
                        src={item.featuredImage || 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=400'}
                        style={{ height: '150px', objectFit: 'cover' }}
                      />
                    }
                  >
                    <Card.Meta
                      title={
                        <Text strong style={{ fontSize: '14px' }}>
                          {item.title.substring(0, 50)}
                          {item.title.length > 50 ? '...' : ''}
                        </Text>
                      }
                      description={
                        <>
                          <div style={{ marginBottom: 8 }}>
                            <Tag color="blue">{item.category}</Tag>
                            <Text type="secondary" style={{ marginLeft: 4 }}>
                              {item.estimatedReadTime} min
                            </Text>
                          </div>
                          <div style={{ marginTop: 8 }}>
                            <Link to={`/content/${item._id}`}>
                              <Button type="link" size="small">Read More</Button>
                            </Link>
                          </div>
                        </>
                      }
                    />
                  </Card>
                </Col>
              ))}
            </Row>
          </Card>
        </Col>
      </Row>

      {/* Quick Actions */}
      <Card 
        title="Quick Actions" 
        style={{ marginTop: 32 }}
        bodyStyle={{ padding: 24 }}
      >
        <Row gutter={[24, 16]}>
          <Col xs={24} sm={12} md={6}>
            <Link to="/consultations">
              <Button 
                type="primary" 
                block 
                size="large"
                icon={<CalendarOutlined />}
                style={{ height: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
              >
                <div style={{ fontSize: '16px', fontWeight: 500 }}>Book Consultation</div>
                <Text type="secondary" style={{ fontSize: '12px' }}>With Expert Dietician</Text>
              </Button>
            </Link>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Link to="/goals">
              <Button 
                block 
                size="large"
                icon={<TrophyOutlined />}
                style={{ height: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
              >
                <div style={{ fontSize: '16px', fontWeight: 500 }}>Set New Goal</div>
                <Text type="secondary" style={{ fontSize: '12px' }}>Track Your Progress</Text>
              </Button>
            </Link>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Link to="/content">
              <Button 
                block 
                size="large"
                icon={<FireOutlined />}
                style={{ height: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
              >
                <div style={{ fontSize: '16px', fontWeight: 500 }}>Read Content</div>
                <Text type="secondary" style={{ fontSize: '12px' }}>Nutrition Tips & Articles</Text>
              </Button>
            </Link>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Link to="/profile">
              <Button 
                block 
                size="large"
                icon={<UserOutlined />}
                style={{ height: '100px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}
              >
                <div style={{ fontSize: '16px', fontWeight: 500 }}>Update Profile</div>
                <Text type="secondary" style={{ fontSize: '12px' }}>Health Information</Text>
              </Button>
            </Link>
          </Col>
        </Row>
      </Card>
    </MainLayout>
  );
};

export default Dashboard;