import { Header } from '@/components/header';
import { Sidebar } from '@/components/sidebar';
import { RebalancingDashboard } from '@/components/rebalancing-dashboard';

export default function RebalancingPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8 pt-6">
          <RebalancingDashboard />
        </div>
      </div>
    </div>
  );
}
