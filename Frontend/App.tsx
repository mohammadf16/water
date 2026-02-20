
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { DataProvider } from './contexts/DataContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import SetupDetailsPage from './pages/SetupDetailsPage';
import UploadPage from './pages/UploadPage';
import UploadHistoryPage from './pages/UploadHistoryPage';
import UploadDetailsPage from './pages/UploadDetailsPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminTemplateImportPage from './pages/AdminTemplateImportPage';
import AdminSetupManagementPage from './pages/AdminSetupManagementPage';
import AdminUserManagementPage from './pages/AdminUserManagementPage';
import ProfilePage from './pages/ProfilePage';
import MainLayout from './components/common/MainLayout';

const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" />;
};

const AdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  return user && user.role === 'Admin' ? children : <Navigate to="/dashboard" />;
};


const App: React.FC = () => {
  return (
    <ThemeProvider>
      <HashRouter>
        <DataProvider>
          <AuthProvider>
            <NotificationProvider>
              <Routes>
                <Route path="/" element={<LoginPage />} />
                <Route path="/dashboard" element={<PrivateRoute><MainLayout><DashboardPage /></MainLayout></PrivateRoute>} />
                <Route path="/setup/:id" element={<PrivateRoute><MainLayout><SetupDetailsPage /></MainLayout></PrivateRoute>} />
                <Route path="/upload/:setupId" element={<PrivateRoute><MainLayout><UploadPage /></MainLayout></PrivateRoute>} />
                <Route path="/history" element={<PrivateRoute><MainLayout><UploadHistoryPage /></MainLayout></PrivateRoute>} />
                <Route path="/upload-details/:uploadId" element={<PrivateRoute><MainLayout><UploadDetailsPage /></MainLayout></PrivateRoute>} />
                <Route path="/profile" element={<PrivateRoute><MainLayout><ProfilePage /></MainLayout></PrivateRoute>} />
                
                <Route path="/admin/dashboard" element={<AdminRoute><MainLayout><AdminDashboardPage /></MainLayout></AdminRoute>} />
                <Route path="/admin/import" element={<AdminRoute><MainLayout><AdminTemplateImportPage /></MainLayout></AdminRoute>} />
                <Route path="/admin/setups" element={<AdminRoute><MainLayout><AdminSetupManagementPage /></MainLayout></AdminRoute>} />
                <Route path="/admin/users" element={<AdminRoute><MainLayout><AdminUserManagementPage /></MainLayout></AdminRoute>} />

                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </NotificationProvider>
          </AuthProvider>
        </DataProvider>
      </HashRouter>
    </ThemeProvider>
  );
};

export default App;
