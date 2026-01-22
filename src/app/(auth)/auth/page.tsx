import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { StaffLoginForm } from '@/components/auth/staff-login-form';
import { AdminLoginForm } from '@/components/auth/admin-login-form';
import { User, Shield } from 'lucide-react';

export default function AuthPage() {
  return (
    <div className="w-full max-w-5xl">
      <Tabs defaultValue="staff" className="w-full">
        <TabsList className="w-auto mx-auto grid grid-cols-2 h-14 p-1 bg-secondary/80 rounded-full">
          <TabsTrigger value="staff" className="text-lg rounded-full flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-md">
            <User/>Personal
          </TabsTrigger>
          <TabsTrigger value="admin" className="text-lg rounded-full flex items-center gap-2 data-[state=active]:bg-background data-[state=active]:shadow-md">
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
