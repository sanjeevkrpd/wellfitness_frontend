import React, { useState, useEffect } from 'react';
import { 
  Row, 
  Col, 
  Card, 
  Typography, 
  Button, 
  Table, 
  Tag, 
  Modal, 
  Form, 
  Input, 
  Select, 
  DatePicker, 
  TimePicker,
  Alert,
  Space,
  Popconfirm,
  message
} from 'antd';
import { 
  CalendarOutlined, 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined, 
  CheckCircleOutlined,
  ClockCircleOutlined,
  CloseCircleOutlined 
} from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { 
  fetchConsultations, 
  bookConsultation, 
  cancelConsultation,
  fetchAvailableSlots,
  clearBookingSuccess 
} from '../redux/slices/consultationSlice';
import MainLayout from '../layouts/MainLayout';
import dayjs from 'dayjs';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const Consultations = () => {
  const dispatch = useDispatch();
  const { consultations, isLoading, bookingSuccess, availableSlots } = useSelector((state) => state.consultations);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedDietician, setSelectedDietician] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [form] = Form.useForm();

  useEffect(() => {
    dispatch(fetchConsultations());
  }, [dispatch]);

  useEffect(() => {
    if (bookingSuccess) {
      message.success('Consultation booked successfully!');
      dispatch(clearBookingSuccess());
      setIsModalVisible(false);
      form.resetFields();
    }
  }, [bookingSuccess, dispatch, form]);

  const handleBookConsultation = (values) => {
    const formattedData = {
      ...values,
      date: values.date.format('YYYY-MM-DD'),
      timeSlot: values.timeSlot,
    };
    dispatch(bookConsultation(formattedData));
  };

  const handleCancelConsultation = (id) => {
    dispatch(cancelConsultation(id));
    message.success('Consultation cancelled successfully!');
  };

  const handleDieticianChange = (value) => {
    setSelectedDietician(value);
    setSelectedDate(null);
    form.setFieldsValue({ timeSlot: null });
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    if (selectedDietician && date) {
      dispatch(fetchAvailableSlots({
        dietician: selectedDietician,
        date: date.format('YYYY-MM-DD')
      }));
    }
  };

  const dieticianOptions = [
    { value: 'dr-john-smith', label: 'Dr. John Smith', specialty: 'Weight Management' },
    { value: 'dr-sarah-jones', label: 'Dr. Sarah Jones', specialty: 'Sports Nutrition' },
    { value: 'dr-michael-brown', label: 'Dr. Michael Brown', specialty: 'Clinical Nutrition' },
  ];

  const typeOptions = [
    { value: 'initial-assessment', label: 'Initial Assessment' },
    { value: 'follow-up', label: 'Follow-up Session' },
    { value: 'nutrition-planning', label: 'Nutrition Planning' },
    { value: 'progress-review', label: 'Progress Review' },
  ];

  const columns = [
    {
      title: 'Date & Time',
      dataIndex: 'date',
      key: 'date',
      render: (date, record) => (
        <div>
          <div>{dayjs(date).format('DD MMM YYYY')}</div>
          <Text type="secondary">{record.timeSlot}</Text>
        </div>
      ),
      sorter: (a, b) => new Date(a.date) - new Date(b.date),
    },
    {
      title: 'Dietician',
      dataIndex: 'dietician',
      key: 'dietician',
      render: (value) => {
        const dietician = dieticianOptions.find(d => d.value === value);
        return dietician ? dietician.label : value;
      },
    },
    {
      title: 'Type',
      dataIndex: 'type',
      key: 'type',
      render: (value) => {
        const type = typeOptions.find(t => t.value === value);
        return type ? type.label : value;
      },
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        let color = 'default';
        let icon = null;
        
        switch(status) {
          case 'confirmed':
            color = 'success';
            icon = <CheckCircleOutlined />;
            break;
          case 'pending':
            color = 'warning';
            icon = <ClockCircleOutlined />;
            break;
          case 'cancelled':
            color = 'error';
            icon = <CloseCircleOutlined />;
            break;
          case 'completed':
            color = 'blue';
            icon = <CheckCircleOutlined />;
            break;
          default:
            color = 'default';
        }
        
        return (
          <Tag color={color} icon={icon}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Tag>
        );
      },
    },
    {
      title: 'Platform',
      dataIndex: 'platform',
      key: 'platform',
      render: (platform) => platform.replace('-', ' ').toUpperCase(),
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          {record.status === 'pending' && (
            <>
              <Button type="link" size="small" icon={<EditOutlined />}>
                Reschedule
              </Button>
              <Popconfirm
                title="Are you sure to cancel this consultation?"
                onConfirm={() => handleCancelConsultation(record._id)}
                okText="Yes"
                cancelText="No"
              >
                <Button type="link" size="small" danger icon={<DeleteOutlined />}>
                  Cancel
                </Button>
              </Popconfirm>
            </>
          )}
          {record.status === 'confirmed' && (
            <Button type="link" size="small">
              Join Meeting
            </Button>
          )}
        </Space>
      ),
    },
  ];

  return (
    <MainLayout>
      <div style={{ marginBottom: 32 }}>
        <div className="space-between">
          <div>
            <Title level={2}>My Consultations</Title>
            <Text type="secondary">Manage your appointments with nutrition experts</Text>
          </div>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            size="large"
            onClick={() => setIsModalVisible(true)}
          >
            Book New Consultation
          </Button>
        </div>
      </div>

      <Row gutter={[24, 24]}>
        {/* Stats */}
        <Col xs={24}>
          <Row gutter={[16, 16]}>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Total Consultations"
                  value={consultations.length}
                  prefix={<CalendarOutlined />}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Upcoming"
                  value={consultations.filter(c => c.status === 'confirmed' || c.status === 'pending').length}
                  valueStyle={{ color: '#52c41a' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Completed"
                  value={consultations.filter(c => c.status === 'completed').length}
                  valueStyle={{ color: '#1890ff' }}
                />
              </Card>
            </Col>
            <Col xs={12} sm={6}>
              <Card>
                <Statistic
                  title="Cancelled"
                  value={consultations.filter(c => c.status === 'cancelled').length}
                  valueStyle={{ color: '#f5222d' }}
                />
              </Card>
            </Col>
          </Row>
        </Col>

        {/* Consultations Table */}
        <Col xs={24}>
          <Card>
            <Table
              columns={columns}
              dataSource={consultations}
              rowKey="_id"
              loading={isLoading}
              pagination={{ pageSize: 10 }}
              locale={{ emptyText: 'No consultations booked yet' }}
            />
          </Card>
        </Col>
      </Row>

      {/* Book Consultation Modal */}
      <Modal
        title="Book New Consultation"
        open={isModalVisible}
        onCancel={() => {
          setIsModalVisible(false);
          form.resetFields();
          setSelectedDietician(null);
          setSelectedDate(null);
        }}
        footer={null}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleBookConsultation}
          initialValues={{
            type: 'initial-assessment',
            platform: 'google-meet',
            duration: 60,
          }}
        >
          <Row gutter={16}>
            <Col span={24}>
              <Form.Item
                name="dietician"
                label="Select Dietician"
                rules={[{ required: true, message: 'Please select a dietician' }]}
              >
                <Select
                  placeholder="Choose a dietician"
                  onChange={handleDieticianChange}
                  allowClear
                >
                  {dieticianOptions.map((dietician) => (
                    <Option key={dietician.value} value={dietician.value}>
                      <div>
                        <div>{dietician.label}</div>
                        <Text type="secondary" style={{ fontSize: '12px' }}>
                          {dietician.specialty}
                        </Text>
                      </div>
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="type"
                label="Consultation Type"
                rules={[{ required: true, message: 'Please select consultation type' }]}
              >
                <Select placeholder="Select type">
                  {typeOptions.map((type) => (
                    <Option key={type.value} value={type.value}>
                      {type.label}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="duration"
                label="Duration (minutes)"
                rules={[{ required: true }]}
              >
                <Select>
                  <Option value={30}>30 minutes</Option>
                  <Option value={60}>60 minutes</Option>
                  <Option value={90}>90 minutes</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="date"
                label="Select Date"
                rules={[{ required: true, message: 'Please select a date' }]}
              >
                <DatePicker
                  style={{ width: '100%' }}
                  disabledDate={(current) => {
                    return current && current < dayjs().startOf('day');
                  }}
                  onChange={handleDateChange}
                />
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="timeSlot"
                label="Select Time Slot"
                rules={[{ required: true, message: 'Please select a time slot' }]}
              >
                <Select 
                  placeholder="Choose time slot"
                  disabled={!selectedDietician || !selectedDate}
                >
                  {availableSlots.map((slot) => (
                    <Option key={slot} value={slot}>
                      {slot}
                    </Option>
                  ))}
                  {availableSlots.length === 0 && selectedDietician && selectedDate && (
                    <Option disabled>
                      No slots available for this date
                    </Option>
                  )}
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="platform"
                label="Platform"
                rules={[{ required: true }]}
              >
                <Select>
                  <Option value="google-meet">Google Meet</Option>
                  <Option value="zoom">Zoom</Option>
                  <Option value="phone">Phone Call</Option>
                  <Option value="in-person">In Person</Option>
                </Select>
              </Form.Item>
            </Col>

            <Col span={12}>
              <Form.Item
                name="notes"
                label="Additional Notes (Optional)"
              >
                <TextArea
                  placeholder="Any specific concerns or questions?"
                  rows={3}
                />
              </Form.Item>
            </Col>
          </Row>

          {selectedDietician && selectedDate && availableSlots.length === 0 && (
            <Alert
              message="No available slots"
              description="Please select a different date or dietician."
              type="warning"
              showIcon
              style={{ marginBottom: 16 }}
            />
          )}

          <div style={{ textAlign: 'right', marginTop: 24 }}>
            <Space>
              <Button
                onClick={() => {
                  setIsModalVisible(false);
                  form.resetFields();
                  setSelectedDietician(null);
                  setSelectedDate(null);
                }}
              >
                Cancel
              </Button>
              <Button 
                type="primary" 
                htmlType="submit"
                loading={isLoading}
                disabled={!selectedDietician || !selectedDate || availableSlots.length === 0}
              >
                Book Consultation
              </Button>
            </Space>
          </div>
        </Form>
      </Modal>
    </MainLayout>
  );
};

// Add missing Statistic import
import Statistic from 'antd/es/statistic';

export default Consultations;