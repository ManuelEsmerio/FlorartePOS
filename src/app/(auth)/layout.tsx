import Image from 'next/image';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 md:p-8">
       <div className="mb-8 text-center">
        <h1 className="font-headline text-5xl font-bold text-primary">FloraPOS</h1>
        <p className="text-muted-foreground">El punto de venta para Florería Florarte</p>
       </div>
      {children}
    </main>
  )
}
