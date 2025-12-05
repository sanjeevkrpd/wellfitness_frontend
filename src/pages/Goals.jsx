import React, { useState, useEffect } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Button, 
  List, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  Progress,
  Statistic,
  Space,
  Popconfirm,
  message,
  Empty,
  Divider
} from 'antd';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  TrophyOutlined,
  FireOutlined,
  CheckCircleOutlined,
  CalendarOutlined,
  ArrowUpOutlined,
  LineChartOutlined
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchGoals, 
  createGoal, 
  updateGoalProgress, 
  deleteGoal, 
  fetchGoalStats,
  clearMessages 
} from '../redux/slices/goalSlice';
import MainLayout from '../layouts/MainLayout';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const Goals = () => {
  const dispatch = useDispatch();
  const { goals, stats, isLoading, error, successMessage } = useSelector((state) => state.goals);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isProgressModalVisible, setIsProgressModalVisible] = useState(false);
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [form] = Form.useForm();
  const [progressForm] = Form.useForm();

  useEffect(() => {
    dispatch(fetchGoals());
    dispatch(fetchGoalStats());
  }, [dispatch]);

  useEffect(() => {
    if (successMessage) {
      message.success(successMessage);
      dispatch(clearMessages());
    }
    if (error) {
      message.error(error);
      dispatch(clearMessages());
    }
  }, [successMessage, error, dispatch]);

  const handleCreateGoal = (values) => {
    const formattedData = {
      ...values,
      targetDate: values.targetDate.format('YYYY-MM-DD'),
    };
    dispatch(createGoal(formattedData));
    setIsModalVisible(false);
    form.resetFields();
  };

  const handleUpdateProgress = (values) => {
    if (selectedGoal) {
      dispatch(updateGoalProgress({ id: selectedGoal._id, currentValue: values.currentValue }));
      setIsProgressModalVisible(false);
      progressForm.resetFields();
      setSelectedGoal(null);
    }
  };

  const handleDeleteGoal = (id) => {
    dispatch(deleteGoal(id));
  };

  const openProgressModal = (goal) => {
    setSelectedGoal(goal);
    progressForm.setFieldsValue({ currentValue: goal.currentValue });
    setIsProgressModalVisible(true);
  };

  const categoryColors = {
    nutrition: 'green',
    exercise: 'blue',
    weight: 'purple',
    sleep: 'geekblue',
    hydration: 'cyan',
    'mental-health': 'magenta',
    habits: 'orange',
  };

  const goalColumns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
      render: (text, record) => (
        <div>
          <Text strong>{text}</Text>
          <div>
            <Text type="secondary" style={{ fontSize: '12px' }}>
              {record.description?.substring(0, 50)}
              {record.description?.length > 50 ? '...' : ''}
            </Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => (
        <Tag color={categoryColors[category] || 'default'}>
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </Tag>
      ),
    },
    {
      title: 'Progress',
      dataIndex: 'progress',
      key: 'progress',
      render: (progress, record) => (
        <div style={{ width: 150 }}>
          <Progress percent={progress} size="small" />
          <Text type="secondary" style={{ fontSize: '12px' }}>
            {record.currentValue}/{record.targetValue} {record.unit}
          </Text>
        </div>
      ),
    },
    {
      title: 'Target Date',
      dataIndex: 'targetDate',
      key: 'targetDate',
      render: (date) => dayjs(date).format('DD MMM YYYY'),
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const statusConfig = {
          active: { color: 'processing', text: 'Active' },
          completed: { color: 'success', text: 'Completed' },
          paused: { color: 'warning', text: 'Paused' },
          failed: { color: 'error', text: 'Failed' },
        };
        const config = statusConfig[status] || { color: 'default', text: status };
        return <Tag color={config.color}>{config.text}</Tag>;
      },
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          {record.status === 'active' && (
            <Button 
              type="link" 
              size="small" 
              onClick={() => openProgressModal(record)}
            >
              Update Progress
            </Button>
          )}
          <Popconfirm
            title="Are you sure to delete this goal?"
            onConfirm={() => handleDeleteGoal(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button type="link" size="small" danger icon={<DeleteOutlined />}>
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const activeGoals = goals.filter(g => g.status === 'active');
  const completedGoals = goals.filter(g => g.status === 'completed');

  return (
    <MainLayout>
      <div style={{ marginBottom: 32 }}>
        <div className="space-between">
          <div>
            <Title level={2}>My Wellness Goals</Title>
            <Text type="secondary">Track and achieve your health objectives</Text>
          </div>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            size="large"
            onClick={() => setIsModalVisible(true)}
          >
            Create New Goal
          </Button>
        </div>
      </div>

      {/* Stats Section */}
      {stats && (
        <Row gutter={[24, 24]} style={{ marginBottom: 32 }}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Total Goals"
                value={stats.total}
                prefix={<TrophyOutlined />}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Active Goals"
                value={stats.active}
                valueStyle={{ color: '#1890ff' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Completed"
                value={stats.completed}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Avg. Progress"
                value={stats.averageProgress}
                suffix="%"
                valueStyle={{ color: '#722ed1' }}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Row gutter={[24, 24]}>
        {/* Active Goals */}
        <Col xs={24} lg={12}>
          <Card 
            title={
              <div className="space-between">
                <Title level={4} style={{ margin: 0 }}>
                  <FireOutlined style={{ marginRight: 8 }} />
                  Active Goals
                </Title>
                <Tag color="processing">{activeGoals.length} Active</Tag>
              </div>
            }
            loading={isLoading}
          >
            {activeGoals.length > 0 ? (
              <List
                dataSource={activeGoals}
                renderItem={(goal) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          size="large"
                          style={{ backgroundColor: categoryColors[goal.category] }}
                          icon={<TrophyOutlined />}
                        />
                      }
                      title={<Text strong>{goal.title}</Text>}
                      description={
                        <>
                          <div style={{ marginBottom: 8 }}>
                            <Tag color={categoryColors[goal.category]}>{goal.category}</Tag>
                            <Text type="secondary">
                              Target: {goal.targetValue} {goal.unit} by {dayjs(goal.targetDate).format('MMM DD')}
                            </Text>
                          </div>
                          <div>
                            <Progress 
                              percent={goal.progress} 
                              size="small" 
                              status="active"
                            />
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                              <Text type="secondary">{goal.currentValue} {goal.unit}</Text>
                              <Button 
                                type="link" 
                                size="small"
                                onClick={() => openProgressModal(goal)}
                              >
                                Update
                              </Button>
                            </div>
                          </div>
                        </>
                      }
                    />
                  </List.Item>
                )}
              />
            ) : (
              <Empty
                description="No active goals"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              >
                <Button 
                  type="primary" 
                  onClick={() => setIsModalVisible(true)}
                >
                  Create Your First Goal
                </Button>
              </Empty>
            )}
          </Card>
        </Col>

        {/* Completed Goals */}
        <Col xs={24} lg={12}>
          <Card 
            title={
              <div className="space-between">
                <Title level={4} style={{ margin: 0 }}>
                  <CheckCircleOutlined style={{ marginRight: 8 }} />
                  Completed Goals
                </Title>
                <Tag color="success">{completedGoals.length} Completed</Tag>
              </div>
            }
            loading={isLoading}
          >
            {completedGoals.length > 0 ? (
              <List
                dataSource={completedGoals}
                renderItem={(goal) => (
                  <List.Item>
                    <List.Item.Meta
                      avatar={
                        <Avatar 
                          size="large"
                          style={{ backgroundColor: '#52c41a' }}
                          icon={<CheckCircleOutlined />}
                        />
                      }
                      title={<Text strong>{goal.title}</Text>}
                      description={
                        <>
                          <div style={{ marginBottom: 8 }}>
                            <Tag color="success">{goal.category}</Tag>
                            <Text type="secondary">
                              Achieved: {goal.targetValue} {goal.unit}
                            </Text>
                          </div>
                          <div>
                            <Progress 
                              percent={100} 
                              size="small" 
                              status="success"
                            />
                            <Text type="secondary" style={{ display: 'block', marginTop: 4 }}>
                              Completed on {dayjs(goal.updatedAt).format('MMM DD, YYYY')}
                            </Text>
                          </div>
                        </>
                      }
                    />
                  </List.Item>
                )}
              />
            ) : (
              <Empty
                description="No completed goals yet"
                image={Empty.PRESENTED_IMAGE_SIMPLE}
              />
            )}
          </Card>
        </Col>

        {/* All Goals Table */}
        <Col xs={24}>
          <Card 
            title="All Goals"
            extra={
              <Button 
                type="link" 
                icon={<LineChartOutlined />}
                onClick={() => dispatch(fetchGoalStats())}
              >
                Refresh Stats
              </Button>
            }
          >
            <Table
              columns={goalColumns}
              dataSource={goals}
              rowKey="_id"
              loading={isLoading}
              pagination={{ pageSize: 5 }}
              locale={{ emptyText: 'No goals created yet' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Create Goal Modal */}
      <Modal
        title="Create New Goal"
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateGoal}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="title"
                label="Goal Title"
                rules={[{ required: true, message: 'Please enter goal title' }]}
              >
                <Input placeholder="e.g., Drink 8 glasses of water daily" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="description"
                label="Description (Optional)"
              >
                <TextArea
                  placeholder="Describe your goal in detail..."
                  rows={3}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="category"
                label="Category"
                rules={[{ required: true, message: 'Please select category' }]}
              >
                <Select placeholder="Select category">
                  {Object.keys(categoryColors).map((category) => (
                    <Option key={category} value={category}>
                      {category.charAt(0).toUpperCase() + category.slice(1)}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="unit"
                label="Unit"
                rules={[{ required: true, message: 'Please enter unit' }]}
              >
                <Input placeholder="e.g., glasses, kg, hours, steps" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="targetValue"
                label="Target Value"
                rules={[
                  { required: true, message: 'Please enter target value' },
                  { type: 'number', transform: value => Number(value), message: 'Must be a number' }
                ]}
              >
                <Input type="number" placeholder="e.g., 8" />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="currentValue"
                label="Current Value"
                initialValue={0}
                rules={[
                  { required: true, message: 'Please enter current value' },
                  { type: 'number', transform: value => Number(value), message: 'Must be a number' }
                ]}
              >
                <Input type="number" placeholder="e.g., 0" />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="targetDate"
                label="Target Date"
                rules={[{ required: true, message: 'Please select target date' }]}
              >
                <DatePicker
                  style={{ width: '100%' }}
                  disabledDate={(current) => {
                    return current && current < dayjs().startOf('day');
                  }}
                />
              </Form.Item>
            </Col>

            <Col span={24}>
              <Form.Item
                name="reminders"
                label="Reminders (Optional)"
              >
                <Select mode="multiple" placeholder="Select reminders">
                  <Option value="daily">Daily</Option>
                  <Option value="weekly">Weekly</Option>
                  <Option value="monthly">Monthly</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <div style={{ textAlign: 'right', marginTop: 24 }}>
            <Space>
              <Button onClick={() => setIsModalVisible(false)}>
                Cancel
              </Button>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={isLoading}
              >
                Create Goal
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>

      {/* Update Progress Modal */}
      <Modal
        title="Update Goal Progress"
        open={isProgressModalVisible}
        onCancel={() => {
          setIsProgressModalVisible(false);
          progressForm.resetFields();
          setSelectedGoal(null);
        }}
        footer={null}
        width={400}
      >
        {selectedGoal && (
          <>
            <div style={{ marginBottom: 24 }}>
              <Text strong>{selectedGoal.title}</Text>
              <div style={{ marginTop: 8 }}>
                <Progress 
                  percent={selectedGoal.progress} 
                  status="active" 
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
                  <Text type="secondary">
                    Current: {selectedGoal.currentValue} {selectedGoal.unit}
                  </Text>
                  <Text type="secondary">
                    Target: {selectedGoal.targetValue} {selectedGoal.unit}
                  </Text>
                </div>
              </div>
            </div>

            <Form
              form={progressForm}
              layout="vertical"
              onFinish={handleUpdateProgress}
            >
              <Form.Item
                name="currentValue"
                label="Update Current Value"
                rules={[
                  { required: true, message: 'Please enter current value' },
                  { type: 'number', transform: value => Number(value), message: 'Must be a number' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (value <= selectedGoal.targetValue) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('Cannot exceed target value'));
                    },
                  }),
                ]}
              >
                <Input 
                  type="number" 
                  placeholder={`Enter value in ${selectedGoal.unit}`}
                  max={selectedGoal.targetValue}
                />
              </Form.Item>

              <div style={{ textAlign: 'right' }}>
                <Space>
                  <Button onClick={() => setIsProgressModalVisible(false)}>
                    Cancel
                  </Button>
                  <Button 
                    type="primary" 
                    htmlType="submit"
                    loading={isLoading}
                  >
                    Update Progress
                  </Button>
                </Space>
              </div>
            </Form>
          </>
        )}
      </Modal>
    </MainLayout>
  );
};

// Add missing imports
import Table from 'antd/es/table';
import Avatar from 'antd/es/avatar';

export default Goals;