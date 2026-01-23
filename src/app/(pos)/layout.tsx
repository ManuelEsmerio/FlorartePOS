import { ProtectedPage } from '@/components/shared/protected-page';

export default function PosLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <ProtectedPage allowedRoles={['staff', 'admin']}>
      <div className="bg-background">
        {children}
      </div>
    </ProtectedPage>
  )
}
