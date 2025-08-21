import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { Button } from '../components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { useMemo, useState } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { api } from 'src/lib/api'

type Tx = { date: string; type: 'income'|'expense'; amount: number; category: string; notes?: string; source: 'cash'|'bank' }

const schema = z.object({
  date: z.string(),
  type: z.enum(['income','expense']),
  amount: z.number().positive(),
  category: z.string().min(1),
  notes: z.string().optional(),
  source: z.enum(['cash','bank'])
})

const seed: Tx[] = [
  { date: '2025-08-10', type: 'income', amount: 2500, category: 'Sales', source: 'cash' },
  { date: '2025-08-11', type: 'expense', amount: 600, category: 'Courier', source: 'bank' },
  { date: '2025-08-12', type: 'income', amount: 1800, category: 'Repair', source: 'bank' },
]

export const Route = createFileRoute('/transactions/')({
  component: Transactions,
})

function Transactions() {
  const [rows, setRows] = useState<Tx[]>(seed)
  const [filters, setFilters] = useState<{date?: string; category?: string; source?: Tx['source']}>({})
  const [receipt, setReceipt] = useState<File | null>(null)

  const filtered = useMemo(() => rows.filter(r => (
    (!filters.date || r.date === filters.date) &&
    (!filters.category || r.category === filters.category) &&
    (!filters.source || r.source === filters.source)
  )), [rows, filters])

  const form = useForm<z.infer<typeof schema>>({ resolver: zodResolver(schema) })

  const onSubmit = async (values: z.infer<typeof schema>) => {
    try {
      const formData = new FormData()
      Object.entries(values).forEach(([k, v]) => formData.append(k, String(v)))
      if (receipt) formData.append('receipt', receipt)
      await api.post('/transactions', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
    } catch {}
    setRows(prev => [{...values}, ...prev])
  }

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Transactions</CardTitle>
          <div className="flex gap-2">
            <Input type="date" className="rounded-xl" onChange={(e) => setFilters(f => ({...f, date: e.target.value||undefined}))} />
            <Input placeholder="Category" className="rounded-xl" onChange={(e) => setFilters(f => ({...f, category: e.target.value||undefined}))} />
            <Select onValueChange={(v: Tx['source']) => setFilters(f => ({...f, source: v||undefined}))}>
              <SelectTrigger className="rounded-xl w-32"><SelectValue placeholder="Source" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="cash">Cash</SelectItem>
                <SelectItem value="bank">Bank</SelectItem>
              </SelectContent>
            </Select>
            <Dialog>
              <DialogTrigger asChild>
                <Button className="rounded-xl">Add Transaction</Button>
              </DialogTrigger>
              <DialogContent className="rounded-2xl">
                <DialogHeader>
                  <DialogTitle>New Transaction</DialogTitle>
                </DialogHeader>
                <form className="grid gap-3" onSubmit={form.handleSubmit(onSubmit)}>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label>Date</Label>
                      <Input type="date" {...form.register('date')} />
                    </div>
                    <div>
                      <Label>Type</Label>
                      <Select onValueChange={(v) => form.setValue('type', v as any)}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="income">Income</SelectItem>
                          <SelectItem value="expense">Expense</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Amount</Label>
                      <Input type="number" step="0.01" {...form.register('amount', { valueAsNumber: true })} />
                    </div>
                    <div>
                      <Label>Category</Label>
                      <Input {...form.register('category')} />
                    </div>
                    <div>
                      <Label>Source</Label>
                      <Select onValueChange={(v) => form.setValue('source', v as any)}>
                        <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="cash">Cash</SelectItem>
                          <SelectItem value="bank">Bank</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="col-span-2">
                      <Label>Notes</Label>
                      <Input {...form.register('notes')} />
                    </div>
                    <div className="col-span-2">
                      <Label>Receipt</Label>
                      <Input type="file" onChange={(e) => setReceipt(e.target.files?.[0] ?? null)} />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <Button type="submit" className="rounded-xl">Save</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Notes</TableHead>
                <TableHead>Source</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((t, i) => (
                <TableRow key={i}>
                  <TableCell>{t.date}</TableCell>
                  <TableCell className={t.type==='income'? 'text-emerald-600':'text-red-600'}>{t.type}</TableCell>
                  <TableCell>₹ {t.amount.toLocaleString()}</TableCell>
                  <TableCell>{t.category}</TableCell>
                  <TableCell>{t.notes||'-'}</TableCell>
                  <TableCell className="capitalize">{t.source}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

