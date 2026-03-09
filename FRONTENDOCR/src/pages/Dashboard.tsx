import React, { useEffect, useMemo, useState } from 'react'
import { Card, Space, Button, Statistic, Row, Col, message, Typography, Tag } from 'antd'
import api from '../lib/api'

const STATUSES = ['incoming','classified','ocr_ok','ocr_fail','blocked','done'] as const

export default function Dashboard() {
  const [loading, setLoading] = useState(false)
  const [counts, setCounts] = useState<Record<string, number>>({})
  const role = localStorage.getItem('user_role') || 'ROLE_OPERATOR'
  const display = localStorage.getItem('display_name') || ''

  const refresh = async () => {
    const res = await api.get('/documents')
    const c: Record<string, number> = {}
    for (const d of res.data) c[d.status] = (c[d.status] || 0) + 1
    setCounts(c)
  }

  useEffect(() => { refresh() }, [])

  const createJob = async (job_type: string) => {
    setLoading(true)
    try {
      await api.post('/jobs', { job_type })
      message.success(`Job "${job_type}" lancé`)
    } catch (e:any) {
      message.error(e?.response?.data?.detail || 'Erreur')
    } finally {
      setLoading(false)
      refresh()
    }
  }

  const importDocs = async () => {
    setLoading(true)
    try {
      const res = await api.post('/documents/import')
      message.success(`Import: created=${res.data.created}, skipped=${res.data.skipped}`)
    } catch (e:any) {
      message.error(e?.response?.data?.detail || 'Erreur')
    } finally {
      setLoading(false)
      refresh()
    }
  }

  const stageCards = useMemo(() => (
    <Row gutter={[16,16]}>
      {STATUSES.map((k) => (
        <Col xs={12} md={8} lg={4} key={k}>
          <Card>
            <Statistic title={k} value={counts[k] || 0} />
          </Card>
        </Col>
      ))}
    </Row>
  ), [counts])

  return (
    <Space direction="vertical" style={{ width: '100%' }} size="large">
      <Card>
        <Space direction="vertical" style={{ width: '100%' }} size="middle">
          <Space wrap style={{ justifyContent: 'space-between', width: '100%' }}>
            <Space>
              <Typography.Title level={3} style={{ margin: 0 }}>Pilotage</Typography.Title>
              {role ? <Tag>{role}</Tag> : null}
              {display ? <Typography.Text type="secondary">{display}</Typography.Text> : null}
            </Space>
            <Button onClick={refresh}>Rafraîchir</Button>
          </Space>

          <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
            Utilisez les boutons ci-dessous pour exécuter les étapes ETAPE_01 → ETAPE_02 → ETAPE_03.
          </Typography.Paragraph>

          <Space wrap>
            <Button onClick={importDocs} loading={loading}>
              Scanner & Importer (SOURCE_DIR)
            </Button>
            <Button type="primary" onClick={() => createJob('classify')} loading={loading}>
              ETAPE_01 — Classement
            </Button>
            <Button type="primary" onClick={() => createJob('ocr')} loading={loading}>
              ETAPE_02 — OCR & Contrôle
            </Button>
            <Button type="primary" onClick={() => createJob('sync')} loading={loading}>
              ETAPE_03 — EDMS + Odoo
            </Button>
          </Space>
        </Space>
      </Card>

      {stageCards}
    </Space>
  )
}
