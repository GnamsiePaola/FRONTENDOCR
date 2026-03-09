import React, { useEffect, useState } from 'react'
import { Table, Tag, Card, Button } from 'antd'
import api from '../lib/api'

export default function Jobs() {
  const [rows, setRows] = useState<any[]>([])

  const load = async () => {
    const res = await api.get('/jobs')
    setRows(res.data)
  }
  useEffect(() => { load() }, [])

  return (
    <Card title="Jobs" extra={<Button onClick={load}>Rafraîchir</Button>}>
      <Table
        rowKey="id"
        dataSource={rows}
        pagination={{ pageSize: 20 }}
        columns={[
          { title: 'ID', dataIndex: 'id' },
          { title: 'Type', dataIndex: 'job_type', render: (v:any) => <Tag>{v}</Tag> },
          { title: 'Statut', dataIndex: 'status', render: (v:any) => <Tag>{v}</Tag> },
          { title: 'Stats', dataIndex: 'stats_json' },
        ]}
      />
    </Card>
  )
}
