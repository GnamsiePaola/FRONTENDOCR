import React from 'react'
import { Routes, Route, Navigate, Link, useNavigate } from 'react-router-dom'
import { Layout, Menu, Typography } from 'antd'
import Login from './Login'
import Dashboard from './Dashboard'
import Documents from './Documents'
import Jobs from './Jobs'
import { isAuthed, logout } from '../lib/auth'

const { Header, Content } = Layout

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const token = isAuthed()
  if (!token) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  const navigate = useNavigate()
  const token = isAuthed()

  const items = [
    { key: 'dashboard', label: <Link to="/dashboard">Dashboard</Link> },
    { key: 'documents', label: <Link to="/documents">Documents</Link> },
    { key: 'jobs', label: <Link to="/jobs">Jobs</Link> },
    { key: 'logout', label: <span onClick={() => { logout(); navigate('/login') }}>Logout</span> },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <Typography.Text style={{ color: 'white', fontWeight: 700, cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>
          OCR Apps
        </Typography.Text>
        {token ? (
          <Menu theme="dark" mode="horizontal" selectable={false} items={items} />
        ) : null}
      </Header>

      <Content style={{ padding: 24 }}>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/documents" element={<PrivateRoute><Documents /></PrivateRoute>} />
          <Route path="/jobs" element={<PrivateRoute><Jobs /></PrivateRoute>} />
          <Route path="*" element={<Navigate to={token ? "/dashboard" : "/login"} replace />} />
        </Routes>
      </Content>
    </Layout>
  )
}
