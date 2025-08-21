import { Button } from "../components/ui/button";
import { Bell, Plus, Search } from "lucide-react";
import { Input } from "../components/ui/input";

export function Topbar() {
  return (
    <div className="sticky top-0 z-30 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="hidden md:flex items-center gap-3">
          <div className="text-lg font-semibold">ElectroBooks</div>
          <div className="text-xs text-muted-foreground">Accounting + Stock</div>
        </div>
        <div className="flex-1 flex items-center justify-center max-w-xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input className="pl-9 rounded-2xl" placeholder="Search transactions, stock, reports..." />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" className="rounded-2xl"><Plus className="h-4 w-4 mr-1" />Quick Add</Button>
          <Button variant="ghost" size="icon" className="rounded-full">
            <Bell className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}

