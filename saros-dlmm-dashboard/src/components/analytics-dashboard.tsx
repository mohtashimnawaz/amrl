'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity, Calendar } from 'lucide-react';

// Mock data for charts
const pnlData = [
  { date: '2024-01-01', value: 1000 },
  { date: '2024-01-02', value: 1050 },
  { date: '2024-01-03', value: 1120 },
  { date: '2024-01-04', value: 1080 },
  { date: '2024-01-05', value: 1200 },
  { date: '2024-01-06', value: 1180 },
  { date: '2024-01-07', value: 1250 },
];

const yieldData = [
  { pool: 'SOL/USDC', yield: 24.5, volume: 850000 },
  { pool: 'BONK/SOL', yield: 18.3, volume: 420000 },
  { pool: 'USDT/USDC', yield: 8.1, volume: 320000 },
  { pool: 'mSOL/SOL', yield: 15.2, volume: 280000 },
];

const binDistribution = [
  { name: 'Bin 10-12', value: 25, color: '#8884d8' },
  { name: 'Bin 13-15', value: 35, color: '#82ca9d' },
  { name: 'Bin 16-18', value: 40, color: '#ffc658' },
];

export const AnalyticsDashboard = () => {
  const [timeframe, setTimeframe] = useState('7d');
  const [selectedPool, setSelectedPool] = useState('all');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Analytics</h2>
          <p className="text-muted-foreground">Detailed insights into your LP performance</p>
        </div>
        <div className="flex items-center space-x-2">
          <Select value={selectedPool} onValueChange={setSelectedPool}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Pool" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Pools</SelectItem>
              <SelectItem value="SOL/USDC">SOL/USDC</SelectItem>
              <SelectItem value="BONK/SOL">BONK/SOL</SelectItem>
              <SelectItem value="USDT/USDC">USDT/USDC</SelectItem>
            </SelectContent>
          </Select>
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-[120px]">
              <SelectValue placeholder="Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">24 Hours</SelectItem>
              <SelectItem value="7d">7 Days</SelectItem>
              <SelectItem value="30d">30 Days</SelectItem>
              <SelectItem value="90d">90 Days</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total PnL</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">+$234.12</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline h-3 w-3 mr-1" />
              +5.2% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg APY</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">16.5%</div>
            <p className="text-xs text-muted-foreground">
              Across all positions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fees Collected</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$89.45</div>
            <p className="text-xs text-muted-foreground">
              Last {timeframe}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Best Performing Pool</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">SOL/USDC</div>
            <p className="text-xs text-muted-foreground">
              24.5% APY
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* PnL Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Portfolio Value</CardTitle>
            <CardDescription>Total value over time</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={pnlData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#8884d8" 
                  strokeWidth={2}
                  dot={{ fill: '#8884d8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Yield Comparison */}
        <Card>
          <CardHeader>
            <CardTitle>Pool Performance</CardTitle>
            <CardDescription>Yield comparison across pools</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={yieldData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="pool" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="yield" fill="#82ca9d" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Bin Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Liquidity Distribution</CardTitle>
            <CardDescription>Distribution across price bins</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={binDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={60}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {binDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Pool Rankings */}
        <Card>
          <CardHeader>
            <CardTitle>Pool Rankings</CardTitle>
            <CardDescription>Sorted by current APY</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {yieldData
              .sort((a, b) => b.yield - a.yield)
              .map((pool, index) => (
                <div key={pool.pool} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge variant="outline">#{index + 1}</Badge>
                    <span className="font-medium">{pool.pool}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{pool.yield}%</div>
                    <div className="text-xs text-muted-foreground">
                      ${(pool.volume / 1000).toFixed(0)}k vol
                    </div>
                  </div>
                </div>
              ))}
          </CardContent>
        </Card>

        {/* Strategy Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Strategy Performance</CardTitle>
            <CardDescription>Active rebalancing strategies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Conservative Strategy</span>
                <span className="font-medium">+12.3%</span>
              </div>
              <Progress value={75} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Aggressive Strategy</span>
                <span className="font-medium">+24.7%</span>
              </div>
              <Progress value={90} className="h-2" />
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Auto-Rebalance</span>
                <span className="font-medium">+18.5%</span>
              </div>
              <Progress value={82} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
