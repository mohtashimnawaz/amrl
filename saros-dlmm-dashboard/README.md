# Saros DLMM Liquidity Provider Dashboard

A comprehensive dashboard for managing Dynamic Liquidity Market Maker (DLMM) positions on Solana using the Saros Finance protocol.

## 🚀 Features

### Phase 1 - Core LP Dashboard ✅
- [x] **Wallet Integration**: Support for Phantom, Solflare, and other Solana wallets
- [x] **LP Position Display**: Real-time view of active liquidity positions
- [x] **Portfolio Overview**: Total liquidity, PnL, and yield statistics
- [x] **Basic LP Management**: Add/remove liquidity interface

### Phase 2 - Advanced Tools 🚧
- [x] **Automated Rebalancing Dashboard**: UI for managing rebalancing strategies
- [x] **Position Management**: Detailed position analytics and controls
- [ ] **Advanced Orders**: Limit and stop-loss order functionality (coming soon)

### Phase 3 - Analytics & Simulation 🚧
- [x] **Portfolio Analytics**: Interactive charts for PnL, yield history, and bin distribution
- [x] **Performance Metrics**: Pool rankings and strategy comparisons
- [ ] **Strategy Backtester**: Historical simulation engine (in progress)

### Phase 4 - Polish & Deployment 📋
- [ ] UI/UX refinements
- [ ] Error handling improvements
- [ ] Production deployment
- [ ] Documentation and demo videos

## 🛠️ Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Radix UI
- **Charts**: Recharts
- **Blockchain**: 
  - Solana Web3.js
  - Solana Wallet Adapter
  - Saros DLMM SDK (integration in progress)
- **Icons**: Lucide React

## 🏃‍♂️ Quick Start

1. **Clone and Install**
   ```bash
   git clone <repository>
   cd saros-dlmm-dashboard
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📱 Pages

- **Dashboard** (`/`) - Overview of LP positions and portfolio statistics
- **LP Positions** (`/positions`) - Detailed position management
- **Rebalancing** (`/rebalancing`) - Automated rebalancing strategies
- **Analytics** (`/analytics`) - Performance charts and insights

## 🔧 Current Status

The application currently uses mock data for demonstration purposes. The Saros DLMM SDK integration is in progress and will replace mock data with real blockchain interactions.

### Working Features:
- ✅ Responsive dashboard layout
- ✅ Wallet connection (UI ready)
- ✅ Position overview with mock data
- ✅ Interactive analytics charts
- ✅ Rebalancing strategy interface
- ✅ Modern UI with dark/light mode support

### Next Steps:
1. Complete Saros DLMM SDK integration
2. Implement real position fetching
3. Add transaction functionality
4. Build backtesting engine
5. Deploy to production

## 🎯 Demo Features

Even with mock data, you can explore:
- **Portfolio Dashboard**: View LP positions, PnL, and yields
- **Position Management**: Add liquidity dialog and position controls
- **Analytics Charts**: Interactive PnL, yield comparison, and distribution charts
- **Rebalancing Strategies**: Strategy management interface
- **Responsive Design**: Works on desktop and mobile

## 📊 Mock Data

The dashboard includes realistic mock data for:
- 3 active LP positions (SOL/USDC, BONK/SOL, USDT/USDC)
- Portfolio statistics and performance metrics
- Historical chart data
- Rebalancing strategies and efficiency metrics

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
