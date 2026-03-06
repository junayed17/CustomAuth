import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router';
import { Button, Avatar, Dropdown } from 'antd';
import { UserOutlined, LogoutOutlined, ProfileOutlined } from '@ant-design/icons';
import { useAuth } from '../auth/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useAuth();

  
  const handleLogout = () => {
    logout();
  };


  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left Navigation Items */}
          <div className="flex items-center space-x-8">
            <NavLink
              to="/"
              className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
            >
              Home
            </NavLink>
          </div>

          {/* Center Logo */}
          <div className="">
            <Link to="/" className="flex items-center">
              <div className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                MyApp
              </div>
            </Link>
          </div>

          {/* Right Side - Profile & Auth */}
          <div className="flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <NavLink to="/profile">
                  <Avatar
                    icon={<UserOutlined />}
                    className="cursor-pointer bg-blue-600 hover:bg-blue-700 transition-colors"
                  />
                </NavLink>

                <Button
                  type="primary"
                  danger
                  onClick={handleLogout}
                  className="h-10"
                >
                  Logout
                </Button>
              </>
            ) : (
              <Button
                type="primary"
                onClick={() => navigate("/login")}
                className="bg-blue-600 hover:bg-blue-700 h-10"
              >
                Login
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
