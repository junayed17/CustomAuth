import { Button, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { HomeOutlined, LockOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const Forbidden = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-red-50 to-orange-100 px-4">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <LockOutlined className="text-9xl text-red-600" />
        </div>
        <div className="text-9xl font-bold text-red-600 mb-4">403</div>
        <Title level={2} className="mb-4">Access Forbidden</Title>
        <Text className="text-gray-600 text-lg block mb-8">
          You don't have permission to access this page. Please log in or contact support.
        </Text>
        <div className="flex gap-4 justify-center">
          <Button 
            type="primary" 
            size="large"
            icon={<HomeOutlined />}
            onClick={() => navigate('/')}
            className="bg-blue-600 hover:bg-blue-700 h-12 px-8"
          >
            Go Home
          </Button>
          <Button 
            size="large"
            onClick={() => navigate('/login')}
            className="h-12 px-8"
          >
            Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Forbidden;
