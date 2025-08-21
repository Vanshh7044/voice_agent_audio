import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { useEffect, useState } from 'react'

type Alert = { id: number; text: string; resolved?: boolean }

export const Route = createFileRoute('/alerts/')({
  component: Alerts,
})

function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([
    { id: 1, text: 'Low stock: USB-C Charger (QTY 3)' },
    { id: 2, text: 'Cash mismatch: ₹-950' },
  ])

  useEffect(() => {
    const id = setInterval(() => {
      // Placeholder for refresh via API
      setAlerts((prev) => prev.map((a) => ({ ...a })))
    }, 30000)
    return () => clearInterval(id)
  }, [])

  return (
    <Card className="rounded-2xl">
      <CardHeader><CardTitle>Active Alerts</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-2">
          {alerts.map((a) => (
            <div key={a.id} className="flex items-center justify-between rounded-xl border p-3 bg-muted/30">
              <div className="text-sm">
                {a.text}
              </div>
              <Button variant="secondary" className="rounded-xl" onClick={() => setAlerts((prev) => prev.filter((x) => x.id !== a.id))}>Resolve</Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

