import { Button, Typography } from 'antd';
import { useNavigate } from 'react-router';
import { HomeOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="text-center">
        <div className="text-9xl font-bold text-blue-600 mb-4">404</div>
        <Title level={2} className="mb-4">Page Not Found</Title>
        <Text className="text-gray-600 text-lg block mb-8">
          Sorry, the page you are looking for doesn't exist or has been moved.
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
            onClick={() => navigate(-1)}
            className="h-12 px-8"
          >
            Go Back
          </Button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
