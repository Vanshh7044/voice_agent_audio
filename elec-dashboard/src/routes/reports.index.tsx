import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { useRef } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export const Route = createFileRoute('/reports/')({
  component: Reports,
})

function Reports() {
  const ref = useRef<HTMLDivElement>(null)

  const exportPDF = async () => {
    if (!ref.current) return
    const canvas = await html2canvas(ref.current)
    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({ orientation: 'l', unit: 'px', format: [canvas.width, canvas.height] })
    pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height)
    pdf.save('report.pdf')
  }

  const exportCSV = async () => {
    const rows = [
      ['Report', 'Value'],
      ['Profit & Loss (MTD)', '₹ 1,20,000'],
      ['Cash Flow (MTD)', '₹ 75,000'],
    ]
    const csvContent = rows.map((r) => r.join(',')).join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'report.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="grid gap-4">
      <Card className="rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Reports</CardTitle>
          <div className="flex gap-2">
            <Input type="date" className="rounded-xl" />
            <Input type="date" className="rounded-xl" />
            <Button className="rounded-xl" onClick={exportPDF}>Export PDF</Button>
            <Button variant="secondary" className="rounded-xl" onClick={exportCSV}>Export CSV</Button>
          </div>
        </CardHeader>
        <CardContent>
          <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border p-4">
              <div className="font-medium mb-2">Profit & Loss</div>
              <div className="text-2xl">₹ 1,20,000</div>
            </div>
            <div className="rounded-xl border p-4">
              <div className="font-medium mb-2">Cash Flow</div>
              <div className="text-2xl">₹ 75,000</div>
            </div>
            <div className="rounded-xl border p-4">
              <div className="font-medium mb-2">Stock Ledger</div>
              <div className="text-sm text-muted-foreground">Top items by value</div>
            </div>
            <div className="rounded-xl border p-4">
              <div className="font-medium mb-2">VAT Report</div>
              <div className="text-sm text-muted-foreground">Output 18% | Input 18%</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

