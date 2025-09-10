'use client';

import { WalletButton } from '@/components/wallet-button';

export const Header = () => {
  return (
    <header className="border-b bg-background px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-bold">Saros DLMM Dashboard</h1>
          <span className="text-sm text-muted-foreground">Liquidity Provider Hub</span>
        </div>
        <WalletButton />
      </div>
    </header>
  );
};
