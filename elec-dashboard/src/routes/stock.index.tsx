import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { Button } from '../components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { useMemo, useState } from 'react'

type Item = { name: string; qty: number; cost: number; price: number }

const seed: Item[] = [
  { name: 'HDMI Cable', qty: 5, cost: 120, price: 250 },
  { name: 'USB-C Charger', qty: 3, cost: 700, price: 1200 },
  { name: 'SSD 512GB', qty: 22, cost: 2200, price: 3200 },
]

export const Route = createFileRoute('/stock/')({
  component: Stock,
})

function Stock() {
  const [rows, setRows] = useState<Item[]>(seed)

  const totalValue = useMemo(() => rows.reduce((acc, r) => acc + r.qty * r.cost, 0), [rows])

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Stock</CardTitle>
          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-xl">Add Purchase/Sale</Button>
            </DialogTrigger>
            <DialogContent className="rounded-2xl">
              <DialogHeader><DialogTitle>Stock Movement</DialogTitle></DialogHeader>
              <StockForm onAdd={(item) => setRows(prev => {
                const idx = prev.findIndex(p => p.name.toLowerCase() === item.name.toLowerCase())
                if (idx >= 0) {
                  const copy = [...prev]
                  copy[idx] = { ...copy[idx], qty: copy[idx].qty + item.qty, cost: item.cost || copy[idx].cost, price: item.price || copy[idx].price }
                  return copy
                }
                return [item, ...prev]
              })} />
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Qty</TableHead>
                <TableHead className="text-right">Cost</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-right">Total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r, i) => (
                <TableRow key={i} className={r.qty <= 5 ? 'bg-red-50/60 dark:bg-red-950/20' : ''}>
                  <TableCell>{r.name}</TableCell>
                  <TableCell className="text-right">{r.qty}</TableCell>
                  <TableCell className="text-right">₹ {r.cost.toLocaleString()}</TableCell>
                  <TableCell className="text-right">₹ {r.price.toLocaleString()}</TableCell>
                  <TableCell className="text-right">₹ {(r.qty * r.cost).toLocaleString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="mt-3 text-right text-sm text-muted-foreground">Total Stock Value: ₹ {totalValue.toLocaleString()}</div>
        </CardContent>
      </Card>
    </div>
  )
}

function StockForm({ onAdd }: { onAdd: (item: Item) => void }) {
  const [form, setForm] = useState<Item>({ name: '', qty: 0, cost: 0, price: 0 })
  return (
    <form className="grid gap-3" onSubmit={(e) => { e.preventDefault(); onAdd(form) }}>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <Label>Item Name</Label>
          <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <Label>Quantity (purchase + / sale -)</Label>
          <Input type="number" value={form.qty} onChange={(e) => setForm({ ...form, qty: Number(e.target.value) })} />
        </div>
        <div>
          <Label>Cost Price</Label>
          <Input type="number" value={form.cost} onChange={(e) => setForm({ ...form, cost: Number(e.target.value) })} />
        </div>
        <div>
          <Label>Selling Price</Label>
          <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        </div>
      </div>
      <div className="flex justify-end gap-2">
        <Button type="submit" className="rounded-xl">Add</Button>
      </div>
    </form>
  )
}

