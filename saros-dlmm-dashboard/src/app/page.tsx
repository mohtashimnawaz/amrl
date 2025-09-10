import { Header } from '@/components/header';
import { Sidebar } from '@/components/sidebar';
import { DashboardContent } from '@/components/dashboard-content';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <DashboardContent />
      </div>
    </div>
  );
}
