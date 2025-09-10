import { Header } from '@/components/header';
import { Sidebar } from '@/components/sidebar';
import { LPPositionsManager } from '@/components/lp-positions-manager';

export default function PositionsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-8 pt-6">
          <LPPositionsManager />
        </div>
      </div>
    </div>
  );
}
