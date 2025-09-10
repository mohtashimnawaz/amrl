'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import { Button } from '@/components/ui/button';

export const WalletButton = () => {
  const { connected, disconnect } = useWallet();

  if (connected) {
    return (
      <div className="flex items-center gap-2">
        <WalletMultiButton />
        <Button variant="outline" onClick={disconnect}>
          Disconnect
        </Button>
      </div>
    );
  }

  return <WalletMultiButton />;
};
