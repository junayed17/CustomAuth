import { Card, Avatar, Descriptions, Tag, Button, Typography } from "antd";
import {
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EnvironmentOutlined,
  CalendarOutlined,
  EditOutlined,
} from "@ant-design/icons";
import { useAuth } from "../auth/AuthContext";
import { useEffect, useState } from "react";

const { Title, Text } = Typography;

const Profile = () => {
  const { userProfile } = useAuth();
  let [dataa, setDataa] = useState();

  useEffect(() => {
    userProfile().then((data) => setDataa(data.data.user));
  }, []);

  console.log(dataa);

  // Default user data if not logged in
  const userData = {
    name: dataa?.name,
    email:dataa?.email,
    phone: "N/A",
    location: "N/A",
    joinDate: "N/A",
    role:dataa?.role,
    status: "Logged In",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Header Card */}
        <Card className="mb-6 rounded-2xl shadow-lg">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
            <Avatar
              size={120}
              icon={<UserOutlined />}
              className="bg-gradient-to-br from-blue-600 to-indigo-600"
            />
            <div className="flex-1 text-center md:text-left">
              <Title level={2} className="mb-2">
                {userData.name}
              </Title>
              <Text className="text-gray-600 text-lg block mb-3">
                {userData.email}
              </Text>
              <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                <Tag color="blue" className="px-3 py-1">
                  {userData.role}
                </Tag>
                <Tag color="green" className="px-3 py-1">
                  {userData.status}
                </Tag>
              </div>
            </div>
            <Button
              type="primary"
              icon={<EditOutlined />}
              className="bg-blue-600 hover:bg-blue-700 h-10"
            >
              Edit Profile
            </Button>
          </div>
        </Card>

        {/* Personal Information */}
        <Card className="rounded-2xl shadow-lg">
          <Title level={4} className="mb-4">
            Personal Information
          </Title>
          <Descriptions column={{ xs: 1, sm: 1, md: 2 }} bordered size="middle">
            <Descriptions.Item
              label={
                <span className="font-medium">
                  <UserOutlined className="mr-2" />
                  Full Name
                </span>
              }
            >
              {userData.name}
            </Descriptions.Item>

            <Descriptions.Item
              label={
                <span className="font-medium">
                  <MailOutlined className="mr-2" />
                  Email
                </span>
              }
            >
              {userData.email}
            </Descriptions.Item>

            <Descriptions.Item
              label={
                <span className="font-medium">
                  <PhoneOutlined className="mr-2" />
                  Phone
                </span>
              }
            >
              {userData.phone}
            </Descriptions.Item>

            <Descriptions.Item
              label={
                <span className="font-medium">
                  <EnvironmentOutlined className="mr-2" />
                  Location
                </span>
              }
            >
              {userData.location}
            </Descriptions.Item>

            <Descriptions.Item
              label={
                <span className="font-medium">
                  <CalendarOutlined className="mr-2" />
                  Member Since
                </span>
              }
            >
              {userData.joinDate}
            </Descriptions.Item>

            <Descriptions.Item
              label={<span className="font-medium">Account Status</span>}
            >
              <Tag color="green">{userData.status}</Tag>
            </Descriptions.Item>
          </Descriptions>
        </Card>

        {/* Account Statistics */}
        <Card className="mt-6 rounded-2xl shadow-lg">
          <Title level={4} className="mb-4">
            Account Statistics
          </Title>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600 mb-2">24</div>
              <Text className="text-gray-600">Projects</Text>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">156</div>
              <Text className="text-gray-600">Tasks Completed</Text>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600 mb-2">89%</div>
              <Text className="text-gray-600">Success Rate</Text>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
