import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StaffLoginForm } from '@/components/auth/staff-login-form';
import { AdminLoginForm } from '@/components/auth/admin-login-form';
import { User, Shield } from 'lucide-react';

export default function AuthPage() {
  return (
    <div className="w-full max-w-5xl">
      <Tabs defaultValue="staff" className="w-full">
        <TabsList className="w-full max-w-md mx-auto grid grid-cols-2">
          <TabsTrigger value="staff" className="text-lg gap-2">
            <User/>Personal
          </TabsTrigger>
          <TabsTrigger value="admin" className="text-lg gap-2">
            <Shield/>Admin
          </TabsTrigger>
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
