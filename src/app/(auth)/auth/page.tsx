import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StaffLoginForm } from '@/components/auth/staff-login-form';
import { AdminLoginForm } from '@/components/auth/admin-login-form';

export default function AuthPage() {
  return (
    <div className="w-full max-w-4xl">
      <Tabs defaultValue="staff" className="w-full">
        <TabsList className="grid w-full grid-cols-2 h-14">
          <TabsTrigger value="staff" className="text-lg">Personal</TabsTrigger>
          <TabsTrigger value="admin" className="text-lg">Admin</radix-tabs-trigger>
        </TabsList>
        <TabsContent value="staff" className="mt-8">
          <StaffLoginForm />
        </TabsContent>
        <TabsContent value="admin" className="mt-8">
          <AdminLoginForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
