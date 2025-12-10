import { Wallet, TrendingUp, PiggyBank, Target } from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import PortfolioChart from "@/components/dashboard/PortfolioChart";
import AllocationChart from "@/components/dashboard/AllocationChart";

const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Visão geral do seu patrimônio e investimentos
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Investido"
          value="R$ 112.000,00"
          change="+12.5%"
          changeType="positive"
          icon={Wallet}
          delay={0}
        />
        <StatCard
          title="Rentabilidade do Mês"
          value="+R$ 3.450,00"
          change="+3.18%"
          changeType="positive"
          icon={TrendingUp}
          delay={50}
        />
        <StatCard
          title="Rentabilidade Acumulada"
          value="+R$ 67.000,00"
          change="+148.9%"
          changeType="positive"
          icon={PiggyBank}
          delay={100}
        />
        <StatCard
          title="Projeção 12 Meses"
          value="R$ 185.000,00"
          change="Meta: R$ 200k"
          changeType="neutral"
          icon={Target}
          delay={150}
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <PortfolioChart />
        </div>
        <div>
          <AllocationChart />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "400ms" }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">Atividade Recente</h3>
        <div className="space-y-4">
          {[
            { type: "Compra", asset: "PETR4", value: "R$ 2.500,00", date: "Hoje, 14:30" },
            { type: "Aporte", asset: "Conta Geral", value: "R$ 5.000,00", date: "Ontem, 09:15" },
            { type: "Compra", asset: "BTCF11", value: "R$ 1.200,00", date: "08/12, 16:45" },
            { type: "Dividendo", asset: "MXRF11", value: "R$ 156,80", date: "05/12, 08:00" },
          ].map((activity, index) => (
            <div 
              key={index} 
              className="flex items-center justify-between py-3 border-b border-border last:border-0"
            >
              <div className="flex items-center gap-4">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === "Compra" ? "bg-primary" :
                  activity.type === "Dividendo" ? "bg-success" : "bg-warning"
                }`} />
                <div>
                  <p className="font-medium text-foreground">{activity.type}</p>
                  <p className="text-sm text-muted-foreground">{activity.asset}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-foreground font-mono">{activity.value}</p>
                <p className="text-sm text-muted-foreground">{activity.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
