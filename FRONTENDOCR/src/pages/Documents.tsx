import React, { useEffect, useMemo, useState } from 'react'
import { Table, Tag, Space, Select, Card, Input, Button } from 'antd'
import api from '../lib/api'

const { Search } = Input

export default function Documents() {
  const [rows, setRows] = useState<any[]>([])
  const [status, setStatus] = useState<string | undefined>(undefined)
  const [query, setQuery] = useState<string>('')

  const load = async () => {
    const params: any = {}
    if (status) params.status = status
    const res = await api.get('/documents', { params })
    let data = res.data as any[]
    if (query) {
      const q = query.toLowerCase()
      data = data.filter((d) =>
        String(d.filename || '').toLowerCase().includes(q) ||
        String(d.iddoccomptable || '').toLowerCase().includes(q)
      )
    }
    setRows(data)
  }

  useEffect(() => { load() }, [status])

  const columns = useMemo(() => [
    { title: 'Fichier', dataIndex: 'filename' },
    { title: 'IDDOCCOMPTABLE', dataIndex: 'iddoccomptable' },
    { title: 'Exercice', dataIndex: 'exercicebud' },
    { title: 'Type', dataIndex: 'typedoc', render: (v:any) => <Tag>{v}</Tag> },
    { title: 'Statut', dataIndex: 'status', render: (v:any) => <Tag>{v}</Tag> },
    { title: 'OCR', dataIndex: 'ocr_engine', render: (v:any) => v || '-' },
    { title: 'Conf', dataIndex: 'ocr_confidence', render: (v:any) => (v ?? '-') },
    { title: 'EDMS', dataIndex: 'edms_url', render: (v:any) => v ? <a href={v} target="_blank" rel="noreferrer">ouvrir</a> : '-' },
    { title: 'OdooID', dataIndex: 'odoo_record_id', render: (v:any) => v ?? '-' },
    { title: 'Err', dataIndex: 'error_code', render: (v:any) => v ? <Tag color="red">{v}</Tag> : '-' },
  ], [])

  return (
    <Card title="Documents" extra={<Button onClick={load}>Rafraîchir</Button>}>
      <Space style={{ marginBottom: 16 }} wrap>
        <Select
          allowClear
          placeholder="Filtrer par statut"
          style={{ width: 220 }}
          onChange={(v) => setStatus(v)}
          options={[
            { value: 'incoming', label: 'incoming' },
            { value: 'classified', label: 'classified' },
            { value: 'ocr_ok', label: 'ocr_ok' },
            { value: 'ocr_fail', label: 'ocr_fail' },
            { value: 'blocked', label: 'blocked' },
            { value: 'done', label: 'done' },
          ]}
        />
        <Search placeholder="Rechercher fichier / ID" allowClear style={{ width: 320 }} onSearch={(v) => { setQuery(v); }} />
        <Button onClick={load}>Appliquer</Button>
      </Space>

      <Table
        rowKey="id"
        dataSource={rows}
        pagination={{ pageSize: 20 }}
        columns={columns as any}
      />
    </Card>
  )
}
