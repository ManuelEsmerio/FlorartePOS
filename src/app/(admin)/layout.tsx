import { ProtectedPage } from '@/components/shared/protected-page';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedPage allowedRoles={['admin']}>
      <div className="flex h-screen bg-secondary/20">
        <AdminSidebar />
        <main className="flex-1 flex flex-col h-screen">
          <ScrollArea className="flex-1">
            {children}
          </ScrollArea>
        </main>
      </div>
    </ProtectedPage>
  )
}
