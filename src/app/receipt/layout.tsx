import { Flower2 } from 'lucide-react';

export default function ReceiptLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <header className="flex items-center justify-between whitespace-nowrap border-b bg-card px-10 py-3 shadow-sm no-print">
          <div className="flex items-center gap-4 text-foreground">
              <Flower2 className="size-8 text-primary"/>
              <h2 className="text-lg font-bold">FloraPOS</h2>
          </div>
      </header>
      <main>
        {children}
      </main>
      <footer className="mt-auto py-10 text-center border-t text-muted-foreground text-xs no-print">
          <p>© {new Date().getFullYear()} FloraPOS. Sistema POS v2.4.0</p>
      </footer>
    </>
  )
}
