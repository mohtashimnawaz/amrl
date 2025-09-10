'use client';

import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { 
  Zap, 
  Settings, 
  Clock, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Play,
  Pause
} from 'lucide-react';

interface RebalanceStrategy {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'paused' | 'disabled';
  frequency: string;
  lastRun: string;
  performance: number;
  pools: string[];
}

export const RebalancingDashboard = () => {
  const { connected } = useWallet();
  const [selectedStrategy, setSelectedStrategy] = useState('');
  const [autoRebalance, setAutoRebalance] = useState(true);

  const strategies: RebalanceStrategy[] = [
    {
      id: '1',
      name: 'Conservative Auto-Rebalance',
      description: 'Rebalances when price moves 2% outside of optimal range',
      status: 'active',
      frequency: 'Every 4 hours',
      lastRun: '2 hours ago',
      performance: 12.3,
      pools: ['SOL/USDC', 'USDT/USDC']
    },
    {
      id: '2',
      name: 'Aggressive Range Management',
      description: 'Tight bin management with frequent rebalancing',
      status: 'active',
      frequency: 'Every 1 hour',
      lastRun: '45 minutes ago',
      performance: 24.7,
      pools: ['BONK/SOL']
    },
    {
      id: '3',
      name: 'Volatility-Based Strategy',
      description: 'Adjusts range based on market volatility',
      status: 'paused',
      frequency: 'Dynamic',
      lastRun: '1 day ago',
      performance: 18.5,
      pools: ['mSOL/SOL']
    }
  ];

  const mockPositions = [
    {
      pool: 'SOL/USDC',
      currentPrice: 98.45,
      optimalRange: [95, 102],
      currentRange: [94, 103],
      efficiency: 85,
      needsRebalance: false
    },
    {
      pool: 'BONK/SOL',
      currentPrice: 0.000023,
      optimalRange: [0.000021, 0.000025],
      currentRange: [0.000020, 0.000026],
      efficiency: 72,
      needsRebalance: true
    },
    {
      pool: 'USDT/USDC',
      currentPrice: 1.0001,
      optimalRange: [0.9998, 1.0004],
      currentRange: [0.9995, 1.0007],
      efficiency: 92,
      needsRebalance: false
    }
  ];

  if (!connected) {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Automated Rebalancing</h2>
          <p className="text-muted-foreground">Connect your wallet to configure rebalancing strategies</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Connect Wallet Required</CardTitle>
            <CardDescription>
              Connect your wallet to access automated rebalancing features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground text-center py-8">
              Please connect your wallet to view and configure rebalancing strategies.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Automated Rebalancing</h2>
          <p className="text-muted-foreground">Optimize your LP positions with smart rebalancing</p>
        </div>
        <div className="flex items-center space-x-2">
          <Label htmlFor="auto-rebalance">Auto-Rebalance</Label>
          <Switch
            id="auto-rebalance"
            checked={autoRebalance}
            onCheckedChange={setAutoRebalance}
          />
        </div>
      </div>

      {/* Position Status */}
      <Card>
        <CardHeader>
          <CardTitle>Position Status</CardTitle>
          <CardDescription>Current status of your LP positions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {mockPositions.map((position) => (
              <div key={position.pool} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-semibold">{position.pool}</h3>
                    {position.needsRebalance ? (
                      <Badge variant="destructive">
                        <AlertTriangle className="h-3 w-3 mr-1" />
                        Needs Rebalance
                      </Badge>
                    ) : (
                      <Badge variant="default">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        Optimal
                      </Badge>
                    )}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Current: ${position.currentPrice.toFixed(position.currentPrice < 1 ? 6 : 2)} | 
                    Range: ${position.currentRange[0].toFixed(position.currentPrice < 1 ? 6 : 2)}-${position.currentRange[1].toFixed(position.currentPrice < 1 ? 6 : 2)}
                  </div>
                </div>
                
                <div className="text-right space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-medium">Efficiency:</span>
                    <span className={`text-sm font-bold ${position.efficiency >= 80 ? 'text-green-600' : 'text-orange-600'}`}>
                      {position.efficiency}%
                    </span>
                  </div>
                  <Progress value={position.efficiency} className="w-32 h-2" />
                </div>

                <div className="flex items-center space-x-2">
                  {position.needsRebalance && (
                    <Button size="sm">
                      <Zap className="h-4 w-4 mr-1" />
                      Rebalance Now
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <Settings className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Strategies */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Active Strategies</CardTitle>
            <CardDescription>Manage your rebalancing strategies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {strategies.map((strategy) => (
              <div key={strategy.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium">{strategy.name}</h4>
                    <Badge variant={
                      strategy.status === 'active' ? 'default' : 
                      strategy.status === 'paused' ? 'secondary' : 'outline'
                    }>
                      {strategy.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{strategy.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span><Clock className="inline h-3 w-3 mr-1" />{strategy.frequency}</span>
                    <span>Last: {strategy.lastRun}</span>
                  </div>
                </div>

                <div className="text-right space-y-2">
                  <div className="flex items-center space-x-1">
                    <TrendingUp className="h-4 w-4 text-green-600" />
                    <span className="font-semibold text-green-600">+{strategy.performance}%</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    {strategy.status === 'active' ? (
                      <Button variant="outline" size="sm">
                        <Pause className="h-3 w-3" />
                      </Button>
                    ) : (
                      <Button variant="outline" size="sm">
                        <Play className="h-3 w-3" />
                      </Button>
                    )}
                    <Button variant="outline" size="sm">
                      <Settings className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Create New Strategy</CardTitle>
            <CardDescription>Configure a custom rebalancing strategy</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="strategy-name">Strategy Name</Label>
              <Input id="strategy-name" placeholder="My Custom Strategy" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="target-pool">Target Pool</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select pool" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="SOL/USDC">SOL/USDC</SelectItem>
                  <SelectItem value="BONK/SOL">BONK/SOL</SelectItem>
                  <SelectItem value="USDT/USDC">USDT/USDC</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="trigger-threshold">Price Movement Trigger (%)</Label>
              <Input id="trigger-threshold" type="number" placeholder="2.0" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="frequency">Check Frequency</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select frequency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15min">Every 15 minutes</SelectItem>
                  <SelectItem value="1h">Every hour</SelectItem>
                  <SelectItem value="4h">Every 4 hours</SelectItem>
                  <SelectItem value="24h">Daily</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button className="w-full">Create Strategy</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
