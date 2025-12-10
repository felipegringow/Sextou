import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TrendingUp, Target, Calendar } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
  ComposedChart,
  Area,
  Line,
} from "recharts";
import BenchmarkComparison from "@/components/dashboard/BenchmarkComparison";

const monthlyData = [
  { month: "Jan", real: 2.1, projetado: 1.5 },
  { month: "Fev", real: -0.8, projetado: 1.5 },
  { month: "Mar", real: 3.2, projetado: 1.5 },
  { month: "Abr", real: 1.9, projetado: 1.5 },
  { month: "Mai", real: 2.8, projetado: 1.5 },
  { month: "Jun", real: -1.2, projetado: 1.5 },
  { month: "Jul", real: 4.1, projetado: 1.5 },
  { month: "Ago", real: 2.5, projetado: 1.5 },
  { month: "Set", real: 3.8, projetado: 1.5 },
  { month: "Out", real: 1.7, projetado: 1.5 },
  { month: "Nov", real: 2.9, projetado: 1.5 },
  { month: "Dez", real: 3.5, projetado: 1.5 },
];

const cumulativeData = [
  { month: "Jan", real: 2.1, projetado: 1.5, cdi: 1.1 },
  { month: "Fev", real: 1.3, projetado: 3.0, cdi: 2.2 },
  { month: "Mar", real: 4.5, projetado: 4.6, cdi: 3.3 },
  { month: "Abr", real: 6.5, projetado: 6.1, cdi: 4.5 },
  { month: "Mai", real: 9.5, projetado: 7.7, cdi: 5.6 },
  { month: "Jun", real: 8.2, projetado: 9.3, cdi: 6.8 },
  { month: "Jul", real: 12.6, projetado: 10.9, cdi: 7.9 },
  { month: "Ago", real: 15.4, projetado: 12.6, cdi: 9.1 },
  { month: "Set", real: 19.8, projetado: 14.3, cdi: 10.3 },
  { month: "Out", real: 21.8, projetado: 16.0, cdi: 11.5 },
  { month: "Nov", real: 25.4, projetado: 17.7, cdi: 12.7 },
  { month: "Dez", real: 29.8, projetado: 19.5, cdi: 13.9 },
];

const assetPerformance = [
  { asset: "Ações", rentabilidade: 35.2, color: "hsl(160, 84%, 39%)" },
  { asset: "Cripto", rentabilidade: 85.4, color: "hsl(38, 92%, 50%)" },
  { asset: "FIIs", rentabilidade: 12.8, color: "hsl(217, 91%, 60%)" },
  { asset: "ETFs", rentabilidade: 22.1, color: "hsl(280, 65%, 60%)" },
  { asset: "Renda Fixa", rentabilidade: 11.5, color: "hsl(340, 75%, 55%)" },
  { asset: "Tesouro", rentabilidade: 10.2, color: "hsl(200, 70%, 50%)" },
];

const Rentabilidade = () => {
  const [period, setPeriod] = useState("12m");

  const rentabilidadeMes = 3.18;
  const rentabilidadeAno = 29.8;
  const rentabilidadeAcumulada = 148.9;
  const metaAnual = 25;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Rentabilidade</h1>
          <p className="text-muted-foreground mt-1">
            Acompanhe o desempenho dos seus investimentos
          </p>
        </div>

        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[180px]">
            <Calendar className="w-4 h-4 mr-2" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="3m">Últimos 3 meses</SelectItem>
            <SelectItem value="6m">Últimos 6 meses</SelectItem>
            <SelectItem value="12m">Últimos 12 meses</SelectItem>
            <SelectItem value="all">Todo período</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="stat-card animate-fade-in">
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Rentabilidade do Mês</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-2xl font-bold text-success font-mono">
              +{rentabilidadeMes.toFixed(2)}%
            </p>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "50ms" }}>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Rentabilidade Anual</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-2xl font-bold text-success font-mono">
              +{rentabilidadeAno.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "100ms" }}>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Acumulada Total</span>
              <TrendingUp className="w-4 h-4 text-success" />
            </div>
            <p className="text-2xl font-bold text-success font-mono">
              +{rentabilidadeAcumulada.toFixed(1)}%
            </p>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "150ms" }}>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">Meta Anual</span>
              <Target className="w-4 h-4 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground font-mono">
              {metaAnual}%
            </p>
            <div className="mt-2 h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500"
                style={{ width: `${Math.min((rentabilidadeAno / metaAnual) * 100, 100)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {((rentabilidadeAno / metaAnual) * 100).toFixed(0)}% da meta
            </p>
          </div>
        </div>
      </div>

      {/* Monthly Performance Chart */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">Rentabilidade Mensal</h3>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222, 47%, 10%)",
                  border: "1px solid hsl(217, 33%, 17%)",
                  borderRadius: "8px",
                }}
                formatter={(value: number) => [`${value.toFixed(2)}%`, "Rentabilidade"]}
              />
              <Bar 
                dataKey="real" 
                fill="hsl(160, 84%, 39%)" 
                radius={[4, 4, 0, 0]}
                name="Real"
              />
              <Line 
                type="monotone" 
                dataKey="projetado" 
                stroke="hsl(38, 92%, 50%)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
                name="Projetado"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Cumulative Performance */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "250ms" }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">
          Rentabilidade Acumulada: Real vs Projetada vs CDI
        </h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={cumulativeData}>
              <defs>
                <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
              <XAxis 
                dataKey="month" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(222, 47%, 10%)",
                  border: "1px solid hsl(217, 33%, 17%)",
                  borderRadius: "8px",
                }}
                formatter={(value: number, name: string) => [
                  `${value.toFixed(1)}%`, 
                  name === "real" ? "Real" : name === "projetado" ? "Projetado" : "CDI"
                ]}
              />
              <Legend 
                wrapperStyle={{ paddingTop: "20px" }}
                formatter={(value) => 
                  value === "real" ? "Real" : value === "projetado" ? "Projetado" : "CDI"
                }
              />
              <Area
                type="monotone"
                dataKey="real"
                stroke="hsl(160, 84%, 39%)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorReal)"
              />
              <Line 
                type="monotone" 
                dataKey="projetado" 
                stroke="hsl(38, 92%, 50%)" 
                strokeWidth={2}
                strokeDasharray="5 5"
                dot={false}
              />
              <Line 
                type="monotone" 
                dataKey="cdi" 
                stroke="hsl(215, 20%, 55%)" 
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Benchmark Comparison */}
      <BenchmarkComparison />

      {/* Performance by Asset */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
        <h3 className="text-lg font-semibold text-foreground mb-6">Rentabilidade por Classe de Ativo</h3>
        <div className="space-y-4">
          {assetPerformance
            .sort((a, b) => b.rentabilidade - a.rentabilidade)
            .map((asset, index) => (
            <div key={asset.asset} className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-medium text-foreground">{asset.asset}</span>
                <span className={`font-mono font-medium ${
                  asset.rentabilidade >= 0 ? "text-success" : "text-destructive"
                }`}>
                  {asset.rentabilidade >= 0 ? "+" : ""}{asset.rentabilidade.toFixed(1)}%
                </span>
              </div>
              <div className="h-3 bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full rounded-full transition-all duration-700"
                  style={{ 
                    width: `${Math.min((asset.rentabilidade / 100) * 100, 100)}%`,
                    backgroundColor: asset.color,
                    animationDelay: `${index * 100}ms`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Rentabilidade;
