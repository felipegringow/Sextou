import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator, TrendingUp, PiggyBank, Calendar, Percent } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const Projecoes = () => {
  const [aporteMensal, setAporteMensal] = useState(2000);
  const [taxaAnual, setTaxaAnual] = useState(12);
  const [periodo, setPeriodo] = useState(20);
  const [inflacao, setInflacao] = useState(4.5);
  const [aporteInicial, setAporteInicial] = useState(10000);

  const projecaoData = useMemo(() => {
    const data = [];
    const taxaMensal = taxaAnual / 100 / 12;
    const inflacaoMensal = inflacao / 100 / 12;
    const taxaReal = (1 + taxaMensal) / (1 + inflacaoMensal) - 1;
    
    let valorNominal = aporteInicial;
    let valorReal = aporteInicial;
    let totalInvestido = aporteInicial;

    for (let ano = 0; ano <= periodo; ano++) {
      data.push({
        ano: `Ano ${ano}`,
        nominal: Math.round(valorNominal),
        real: Math.round(valorReal),
        investido: Math.round(totalInvestido),
      });

      for (let mes = 0; mes < 12; mes++) {
        valorNominal = valorNominal * (1 + taxaMensal) + aporteMensal;
        valorReal = valorReal * (1 + taxaReal) + aporteMensal;
        totalInvestido += aporteMensal;
      }
    }

    return data;
  }, [aporteMensal, taxaAnual, periodo, inflacao, aporteInicial]);

  const resultadoFinal = projecaoData[projecaoData.length - 1];
  const lucroNominal = resultadoFinal.nominal - resultadoFinal.investido;
  const lucroReal = resultadoFinal.real - resultadoFinal.investido;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground">Projeções e Estimativas</h1>
        <p className="text-muted-foreground mt-1">
          Simule o crescimento do seu patrimônio com juros compostos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Simulator Form */}
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Simulador Financeiro</h3>
          </div>

          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <PiggyBank className="w-4 h-4 text-muted-foreground" />
                  Aporte Inicial
                </Label>
                <span className="text-sm font-mono text-primary">{formatCurrency(aporteInicial)}</span>
              </div>
              <Input
                type="number"
                value={aporteInicial}
                onChange={(e) => setAporteInicial(Number(e.target.value))}
                className="font-mono"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  Aporte Mensal
                </Label>
                <span className="text-sm font-mono text-primary">{formatCurrency(aporteMensal)}</span>
              </div>
              <Slider
                value={[aporteMensal]}
                onValueChange={(v) => setAporteMensal(v[0])}
                min={100}
                max={20000}
                step={100}
                className="py-2"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <Percent className="w-4 h-4 text-muted-foreground" />
                  Taxa Anual (%)
                </Label>
                <span className="text-sm font-mono text-primary">{taxaAnual}%</span>
              </div>
              <Slider
                value={[taxaAnual]}
                onValueChange={(v) => setTaxaAnual(v[0])}
                min={1}
                max={30}
                step={0.5}
                className="py-2"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  Período (anos)
                </Label>
                <span className="text-sm font-mono text-primary">{periodo} anos</span>
              </div>
              <Slider
                value={[periodo]}
                onValueChange={(v) => setPeriodo(v[0])}
                min={1}
                max={40}
                step={1}
                className="py-2"
              />
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                  Inflação Anual (%)
                </Label>
                <span className="text-sm font-mono text-warning">{inflacao}%</span>
              </div>
              <Slider
                value={[inflacao]}
                onValueChange={(v) => setInflacao(v[0])}
                min={0}
                max={15}
                step={0.5}
                className="py-2"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="lg:col-span-2 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="stat-card animate-fade-in" style={{ animationDelay: "150ms" }}>
              <div className="relative z-10">
                <p className="text-sm text-muted-foreground mb-1">Total Investido</p>
                <p className="text-2xl font-bold text-foreground font-mono">
                  {formatCurrency(resultadoFinal.investido)}
                </p>
              </div>
            </div>

            <div className="stat-card animate-fade-in" style={{ animationDelay: "200ms" }}>
              <div className="relative z-10">
                <p className="text-sm text-muted-foreground mb-1">Patrimônio Final (Nominal)</p>
                <p className="text-2xl font-bold text-primary font-mono">
                  {formatCurrency(resultadoFinal.nominal)}
                </p>
                <p className="text-xs text-success mt-1">
                  +{formatCurrency(lucroNominal)} em juros
                </p>
              </div>
            </div>

            <div className="stat-card animate-fade-in" style={{ animationDelay: "250ms" }}>
              <div className="relative z-10">
                <p className="text-sm text-muted-foreground mb-1">Patrimônio Real (Ajustado)</p>
                <p className="text-2xl font-bold text-success font-mono">
                  {formatCurrency(resultadoFinal.real)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Descontando inflação de {inflacao}%
                </p>
              </div>
            </div>
          </div>

          {/* Chart */}
          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
            <h3 className="text-lg font-semibold text-foreground mb-4">Evolução Patrimonial Projetada</h3>
            <div className="h-[350px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={projecaoData}>
                  <defs>
                    <linearGradient id="colorNominal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(160, 84%, 39%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorReal" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorInvestido" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(215, 20%, 55%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(215, 20%, 55%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(217, 33%, 17%)" />
                  <XAxis 
                    dataKey="ano" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "hsl(215, 20%, 55%)", fontSize: 12 }}
                    tickFormatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(222, 47%, 10%)",
                      border: "1px solid hsl(217, 33%, 17%)",
                      borderRadius: "8px",
                    }}
                    formatter={(value: number, name: string) => [
                      formatCurrency(value),
                      name === "nominal" ? "Nominal" : name === "real" ? "Real" : "Investido"
                    ]}
                  />
                  <Legend 
                    formatter={(value) => 
                      value === "nominal" ? "Valor Nominal" : value === "real" ? "Valor Real" : "Total Investido"
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="nominal"
                    stroke="hsl(160, 84%, 39%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorNominal)"
                  />
                  <Area
                    type="monotone"
                    dataKey="real"
                    stroke="hsl(217, 91%, 60%)"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorReal)"
                  />
                  <Area
                    type="monotone"
                    dataKey="investido"
                    stroke="hsl(215, 20%, 55%)"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fillOpacity={1}
                    fill="url(#colorInvestido)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Table */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "350ms" }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">Projeção Detalhada por Ano</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Ano</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Total Investido</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Valor Nominal</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Valor Real</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">Juros Acumulados</th>
              </tr>
            </thead>
            <tbody>
              {projecaoData.filter((_, i) => i % 5 === 0 || i === projecaoData.length - 1).map((row, index) => (
                <tr key={index} className="border-b border-border/50 hover:bg-accent/50 transition-colors">
                  <td className="py-3 px-4 font-medium text-foreground">{row.ano}</td>
                  <td className="py-3 px-4 text-right font-mono text-muted-foreground">
                    {formatCurrency(row.investido)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-primary">
                    {formatCurrency(row.nominal)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-chart-2">
                    {formatCurrency(row.real)}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-success">
                    +{formatCurrency(row.nominal - row.investido)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Projecoes;
