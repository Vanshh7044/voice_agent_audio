import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Button } from '../components/ui/button'
import { useState } from 'react'

export const Route = createFileRoute('/settings/')({
  component: Settings,
})

function Settings() {
  const [apiUrl, setApiUrl] = useState('https://n8n.example.com/webhook/...')
  const [categories, setCategories] = useState({ income: 'Sales, Service', expense: 'Courier, Rent', stock: 'Components', personal: 'Owner' })

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>API / Webhooks</CardTitle></CardHeader>
        <CardContent className="grid gap-3">
          <Label>Webhook base URL</Label>
          <Input value={apiUrl} onChange={(e) => setApiUrl(e.target.value)} className="rounded-xl" />
          <div className="flex justify-end">
            <Button className="rounded-xl">Save</Button>
          </div>
        </CardContent>
      </Card>
      <Card className="rounded-2xl">
        <CardHeader><CardTitle>Categories</CardTitle></CardHeader>
        <CardContent className="grid gap-3">
          <Label>Income</Label>
          <Input value={categories.income} onChange={(e) => setCategories(c => ({...c, income: e.target.value}))} />
          <Label>Expense</Label>
          <Input value={categories.expense} onChange={(e) => setCategories(c => ({...c, expense: e.target.value}))} />
          <Label>Stock</Label>
          <Input value={categories.stock} onChange={(e) => setCategories(c => ({...c, stock: e.target.value}))} />
          <Label>Personal</Label>
          <Input value={categories.personal} onChange={(e) => setCategories(c => ({...c, personal: e.target.value}))} />
          <div className="flex justify-end">
            <Button className="rounded-xl">Save</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

