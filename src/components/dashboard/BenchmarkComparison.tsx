import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
  CartesianGrid,
} from "recharts";

const benchmarkData = [
  { month: "Jan", carteira: 2.1, cdi: 1.0, ibov: 1.5, ifix: 0.8, sp500: 2.2 },
  { month: "Fev", carteira: 1.3, cdi: 2.0, ibov: -0.5, ifix: 1.6, sp500: 3.5 },
  { month: "Mar", carteira: 4.5, cdi: 3.0, ibov: 2.3, ifix: 2.4, sp500: 5.2 },
  { month: "Abr", carteira: 6.5, cdi: 4.1, ibov: 3.8, ifix: 3.2, sp500: 7.1 },
  { month: "Mai", carteira: 9.5, cdi: 5.1, ibov: 5.2, ifix: 4.0, sp500: 9.8 },
  { month: "Jun", carteira: 8.2, cdi: 6.2, ibov: 4.0, ifix: 4.8, sp500: 11.2 },
  { month: "Jul", carteira: 12.6, cdi: 7.2, ibov: 6.5, ifix: 5.6, sp500: 13.5 },
  { month: "Ago", carteira: 15.4, cdi: 8.3, ibov: 8.2, ifix: 6.4, sp500: 15.1 },
  { month: "Set", carteira: 19.8, cdi: 9.4, ibov: 10.5, ifix: 7.2, sp500: 17.8 },
  { month: "Out", carteira: 21.8, cdi: 10.5, ibov: 11.8, ifix: 8.0, sp500: 19.2 },
  { month: "Nov", carteira: 25.4, cdi: 11.6, ibov: 13.2, ifix: 8.8, sp500: 21.5 },
  { month: "Dez", carteira: 29.8, cdi: 12.8, ibov: 15.5, ifix: 9.6, sp500: 24.2 },
];

const benchmarks = [
  { id: "cdi", label: "CDI", color: "hsl(215, 20%, 55%)" },
  { id: "ibov", label: "IBOV", color: "hsl(38, 92%, 50%)" },
  { id: "ifix", label: "IFIX", color: "hsl(280, 65%, 60%)" },
  { id: "sp500", label: "S&P 500", color: "hsl(340, 75%, 55%)" },
];

const BenchmarkComparison = () => {
  const [selectedBenchmarks, setSelectedBenchmarks] = useState(["cdi", "ibov"]);

  const toggleBenchmark = (id: string) => {
    setSelectedBenchmarks(prev => 
      prev.includes(id) 
        ? prev.filter(b => b !== id)
        : [...prev, id]
    );
  };

  const lastData = benchmarkData[benchmarkData.length - 1];

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "400ms" }}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Comparação com Benchmarks</h3>
          <p className="text-sm text-muted-foreground">Performance da sua carteira vs mercado</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {benchmarks.map((b) => (
            <button
              key={b.id}
              onClick={() => toggleBenchmark(b.id)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                selectedBenchmarks.includes(b.id)
                  ? "bg-primary/10 text-primary border border-primary/30"
                  : "bg-secondary text-muted-foreground border border-transparent"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      {/* Performance Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
        <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
          <p className="text-xs text-muted-foreground">Sua Carteira</p>
          <p className="text-lg font-bold text-primary font-mono">+{lastData.carteira}%</p>
        </div>
        {benchmarks.map((b) => {
          const benchmarkValue = lastData[b.id as keyof typeof lastData] as number;
          const isOutperforming = lastData.carteira > benchmarkValue;
          const diff = isOutperforming 
            ? ((lastData.carteira / benchmarkValue - 1) * 100).toFixed(0)
            : ((benchmarkValue / lastData.carteira - 1) * 100).toFixed(0);
          
          return (
            <div key={b.id} className="p-3 rounded-lg bg-secondary">
              <p className="text-xs text-muted-foreground">{b.label}</p>
              <p className={`text-lg font-bold font-mono ${isOutperforming ? "text-success" : "text-destructive"}`}>
                {isOutperforming ? `+${diff}%` : `-${diff}%`}
              </p>
              <p className="text-xs text-muted-foreground">vs benchmark</p>
            </div>
          );
        })}
      </div>

      {/* Chart */}
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={benchmarkData}>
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
                name === "carteira" ? "Sua Carteira" : name.toUpperCase()
              ]}
            />
            <Legend 
              formatter={(value) => value === "carteira" ? "Sua Carteira" : value.toUpperCase()}
            />
            <Line 
              type="monotone" 
              dataKey="carteira" 
              stroke="hsl(160, 84%, 39%)" 
              strokeWidth={3}
              dot={false}
            />
            {benchmarks.map((b) => 
              selectedBenchmarks.includes(b.id) && (
                <Line 
                  key={b.id}
                  type="monotone" 
                  dataKey={b.id} 
                  stroke={b.color} 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                />
              )
            )}
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BenchmarkComparison;
