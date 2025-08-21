import { Card, CardContent, CardHeader, CardTitle } from './card'
import { motion } from 'framer-motion'

export function KpiCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-2xl shadow-soft">
        <CardHeader>
          <CardTitle className="text-sm text-muted-foreground">{label}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-3xl font-semibold">{value}</div>
          {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
        </CardContent>
      </Card>
    </motion.div>
  )
}

