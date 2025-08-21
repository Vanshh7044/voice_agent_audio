import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table'
import { motion } from 'framer-motion'

const daily = Array.from({ length: 14 }).map((_, i) => ({ day: `D${i+1}`, cash: Math.round(Math.random()*2000-500) }))
const monthly = [
  { month: 'Jan', income: 42000, expenses: 28000 },
  { month: 'Feb', income: 38000, expenses: 32000 },
  { month: 'Mar', income: 50000, expenses: 35000 },
  { month: 'Apr', income: 47000, expenses: 39000 },
]

const latest = [
  { date: '2025-08-15', type: 'Income', amount: 1200, category: 'Sales', source: 'Cash' },
  { date: '2025-08-14', type: 'Expense', amount: 300, category: 'Logistics', source: 'Bank' },
  { date: '2025-08-13', type: 'Income', amount: 800, category: 'Service', source: 'Bank' },
  { date: '2025-08-12', type: 'Expense', amount: 150, category: 'Supplies', source: 'Cash' },
  { date: '2025-08-11', type: 'Income', amount: 2200, category: 'Sales', source: 'Cash' },
]

const alerts = [
  { id: 1, text: 'Low stock: HDMI Cable (QTY 5)' },
  { id: 2, text: 'Pending payment: INV-10021 (₹12,300)' },
  { id: 3, text: 'Unaccounted cash difference: ₹-1,800' },
]

export const Route = createFileRoute('/dashboard/')({
  component: Dashboard,
})

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <Card className="rounded-2xl shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-semibold">{value}</div>
        </CardContent>
      </Card>
    </motion.div>
  )
}

function Dashboard() {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Stat label="Cash in hand" value="₹ 52,300" />
        <Stat label="Bank balance" value="₹ 7,42,000" />
        <Stat label="Stock value" value="₹ 18,90,500" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="rounded-2xl lg:col-span-2">
          <CardHeader>
            <CardTitle>Daily Cash Flow</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={daily}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="cash" stroke="#0ea5e9" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle>Monthly Income vs Expenses</CardTitle>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="income" fill="#10b981" />
                <Bar dataKey="expenses" fill="#ef4444" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="rounded-2xl lg:col-span-2">
          <CardHeader><CardTitle>Latest Transactions</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Source</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {latest.map((l, i) => (
                  <TableRow key={i}>
                    <TableCell>{l.date}</TableCell>
                    <TableCell>{l.type}</TableCell>
                    <TableCell>₹ {l.amount.toLocaleString()}</TableCell>
                    <TableCell>{l.category}</TableCell>
                    <TableCell>{l.source}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardHeader><CardTitle>Alerts</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {alerts.map((a) => (
                <div key={a.id} className="rounded-xl border p-3 text-sm bg-muted/30">{a.text}</div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

