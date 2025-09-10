'use client';

import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Plus, Settings, TrendingUp, TrendingDown } from 'lucide-react';

interface AddLiquidityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddLiquidityDialog = ({ open, onOpenChange }: AddLiquidityDialogProps) => {
  const [amount, setAmount] = useState('');
  const [pool, setPool] = useState('');
  const [binRange, setBinRange] = useState({ min: '', max: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement actual liquidity addition logic
    console.log('Adding liquidity:', { amount, pool, binRange });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add Liquidity</DialogTitle>
          <DialogDescription>
            Provide liquidity to a DLMM pool and start earning fees.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pool">Pool</Label>
            <Select value={pool} onValueChange={setPool}>
              <SelectTrigger>
                <SelectValue placeholder="Select a pool" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="SOL/USDC">SOL/USDC</SelectItem>
                <SelectItem value="BONK/SOL">BONK/SOL</SelectItem>
                <SelectItem value="USDT/USDC">USDT/USDC</SelectItem>
                <SelectItem value="mSOL/SOL">mSOL/SOL</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount (USD)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="1000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="minBin">Min Bin</Label>
              <Input
                id="minBin"
                type="number"
                placeholder="10"
                value={binRange.min}
                onChange={(e) => setBinRange(prev => ({ ...prev, min: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxBin">Max Bin</Label>
              <Input
                id="maxBin"
                type="number"
                placeholder="15"
                value={binRange.max}
                onChange={(e) => setBinRange(prev => ({ ...prev, max: e.target.value }))}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Add Liquidity</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export const LPPositionsManager = () => {
  const { connected } = useWallet();
  const [showAddDialog, setShowAddDialog] = useState(false);

  const mockPositions = [
    {
      id: '1',
      pool: 'SOL/USDC',
      totalValue: 5432.10,
      bins: '12-18',
      pnl: 142.30,
      pnlPercent: 2.62,
      apy: 24.5,
      status: 'Active' as const,
    },
    {
      id: '2',
      pool: 'BONK/SOL',
      totalValue: 3210.45,
      bins: '8-14',
      pnl: 89.20,
      pnlPercent: 2.78,
      apy: 18.3,
      status: 'Active' as const,
    },
    {
      id: '3',
      pool: 'USDT/USDC',
      totalValue: 3703.12,
      bins: '15-17',
      pnl: 2.62,
      pnlPercent: 0.07,
      apy: 8.1,
      status: 'Rebalancing' as const,
    },
  ];

  if (!connected) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>LP Positions</CardTitle>
          <CardDescription>Connect your wallet to view positions</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground text-center py-8">
            Please connect your wallet to view and manage your liquidity positions.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">LP Positions</h2>
          <p className="text-muted-foreground">Manage your liquidity provider positions</p>
        </div>
        <Button onClick={() => setShowAddDialog(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Liquidity
        </Button>
      </div>

      <div className="grid gap-4">
        {mockPositions.map((position) => (
          <Card key={position.id}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <h3 className="text-lg font-semibold">{position.pool}</h3>
                    <Badge variant={position.status === 'Active' ? 'default' : 'secondary'}>
                      {position.status}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <span>Bins: {position.bins}</span>
                    <span>APY: {position.apy}%</span>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-lg font-semibold">
                    ${position.totalValue.toLocaleString()}
                  </div>
                  <div className={`flex items-center text-sm ${
                    position.pnl >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {position.pnl >= 0 ? (
                      <TrendingUp className="mr-1 h-3 w-3" />
                    ) : (
                      <TrendingDown className="mr-1 h-3 w-3" />
                    )}
                    {position.pnl >= 0 ? '+' : ''}${position.pnl.toFixed(2)} ({position.pnlPercent >= 0 ? '+' : ''}{position.pnlPercent}%)
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    Rebalance
                  </Button>
                  <Button variant="outline" size="sm">
                    Remove
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <AddLiquidityDialog open={showAddDialog} onOpenChange={setShowAddDialog} />
    </div>
  );
};
