import { Header } from '@/components/header';
import { Sidebar } from '@/components/sidebar';
import { AnalyticsDashboard } from '@/components/analytics-dashboard';

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8 pt-6">
          <AnalyticsDashboard />
        </div>
      </div>
    </div>
  );
}
