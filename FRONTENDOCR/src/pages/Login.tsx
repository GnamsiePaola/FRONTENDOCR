import React, { useState } from 'react'
import { Card, Form, Input, Button, Typography, Alert } from 'antd'
import api from '../lib/api'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()

  const onFinish = async (values: any) => {
    setLoading(true)
    setError(null)
    try {
      const res = await api.post('/auth/login', values)
      localStorage.setItem('access_token', res.data.access_token)
      localStorage.setItem('user_role', res.data.role)
      if (res.data.display_name) localStorage.setItem('display_name', res.data.display_name)
      navigate('/dashboard')
    } catch (e: any) {
      setError(e?.response?.data?.detail || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 460, margin: '56px auto' }}>
      <Card>
        <Typography.Title level={3} style={{ marginTop: 0 }}>Connexion (Active Directory)</Typography.Title>
        <Typography.Paragraph type="secondary">
          Authentifiez-vous avec votre compte réseau.
        </Typography.Paragraph>

        {error ? <Alert type="error" message={error} style={{ marginBottom: 16 }} /> : null}

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Identifiant" name="username" rules={[{ required: true, message: 'Champ requis' }]}>
            <Input autoFocus />
          </Form.Item>
          <Form.Item label="Mot de passe" name="password" rules={[{ required: true, message: 'Champ requis' }]}>
            <Input.Password />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Se connecter
          </Button>
        </Form>
      </Card>
    </div>
  )
}
