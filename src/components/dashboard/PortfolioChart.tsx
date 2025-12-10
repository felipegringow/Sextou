import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", valor: 45000 },
  { month: "Fev", valor: 52000 },
  { month: "Mar", valor: 48000 },
  { month: "Abr", valor: 61000 },
  { month: "Mai", valor: 55000 },
  { month: "Jun", valor: 67000 },
  { month: "Jul", valor: 75000 },
  { month: "Ago", valor: 72000 },
  { month: "Set", valor: 85000 },
  { month: "Out", valor: 91000 },
  { month: "Nov", valor: 98000 },
  { month: "Dez", valor: 112000 },
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
  }).format(value);
};

const PortfolioChart = () => {
  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Evolução Patrimonial</h3>
          <p className="text-sm text-muted-foreground">Últimos 12 meses</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-2xl font-bold text-foreground font-mono">
            {formatCurrency(112000)}
          </span>
          <span className="text-sm font-medium text-success bg-success/10 px-2 py-1 rounded">
            +148.9%
          </span>
        </div>
      </div>

      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorValor" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
              </linearGradient>
            </defs>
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
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(222, 47%, 10%)",
                border: "1px solid hsl(217, 33%, 17%)",
                borderRadius: "8px",
                boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
              }}
              labelStyle={{ color: "hsl(210, 40%, 98%)" }}
              formatter={(value: number) => [formatCurrency(value), "Patrimônio"]}
            />
            <Area
              type="monotone"
              dataKey="valor"
              stroke="hsl(160, 84%, 39%)"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValor)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PortfolioChart;
