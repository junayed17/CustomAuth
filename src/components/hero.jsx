import React from 'react';
import { Button, Typography } from 'antd';
import { ArrowRightOutlined } from '@ant-design/icons';

const { Title, Paragraph } = Typography;

const Hero = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <Title level={1} className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
          Welcome to Our Platform
        </Title>
        
        <Paragraph className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Build amazing experiences with our powerful tools and seamless authentication system. 
          Get started today and transform your ideas into reality.
        </Paragraph>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            type="primary" 
            size="large" 
            className="bg-blue-600 hover:bg-blue-700 h-12 px-8 text-lg"
            icon={<ArrowRightOutlined />}
            iconPosition="end"
          >
            Get Started
          </Button>
          
          <Button 
            size="large" 
            className="h-12 px-8 text-lg"
          >
            Learn More
          </Button>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🚀</div>
            <Title level={4}>Fast & Reliable</Title>
            <Paragraph className="text-gray-600">
              Lightning-fast performance with reliable infrastructure
            </Paragraph>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🔒</div>
            <Title level={4}>Secure</Title>
            <Paragraph className="text-gray-600">
              Enterprise-grade security to protect your data
            </Paragraph>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">⚡</div>
            <Title level={4}>Easy to Use</Title>
            <Paragraph className="text-gray-600">
              Intuitive interface designed for developers
            </Paragraph>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;