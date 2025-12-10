import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Plus, Calendar, TrendingUp, Wallet } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";

interface Aporte {
  id: string;
  data: string;
  valor: number;
  distribuicao: {
    tipo: string;
    percentual: number;
    valor: number;
  }[];
}

const mockAportes: Aporte[] = [
  { 
    id: "1", 
    data: "2024-12-01", 
    valor: 5000,
    distribuicao: [
      { tipo: "Ações", percentual: 40, valor: 2000 },
      { tipo: "FIIs", percentual: 30, valor: 1500 },
      { tipo: "Renda Fixa", percentual: 20, valor: 1000 },
      { tipo: "Cripto", percentual: 10, valor: 500 },
    ]
  },
  { 
    id: "2", 
    data: "2024-11-01", 
    valor: 4500,
    distribuicao: [
      { tipo: "Ações", percentual: 35, valor: 1575 },
      { tipo: "FIIs", percentual: 35, valor: 1575 },
      { tipo: "Renda Fixa", percentual: 20, valor: 900 },
      { tipo: "Cripto", percentual: 10, valor: 450 },
    ]
  },
  { 
    id: "3", 
    data: "2024-10-01", 
    valor: 5500,
    distribuicao: [
      { tipo: "Ações", percentual: 45, valor: 2475 },
      { tipo: "FIIs", percentual: 25, valor: 1375 },
      { tipo: "Renda Fixa", percentual: 25, valor: 1375 },
      { tipo: "Cripto", percentual: 5, valor: 275 },
    ]
  },
];

const chartData = [
  { month: "Jul", valor: 3500 },
  { month: "Ago", valor: 4000 },
  { month: "Set", valor: 4200 },
  { month: "Out", valor: 5500 },
  { month: "Nov", valor: 4500 },
  { month: "Dez", valor: 5000 },
];

const assetTypes = ["Ações", "FIIs", "Renda Fixa", "Cripto", "ETFs", "Tesouro Direto"];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

const Aportes = () => {
  const [aportes, setAportes] = useState<Aporte[]>(mockAportes);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    data: "",
    valor: "",
    distribuicao: assetTypes.map(tipo => ({ tipo, percentual: 0 })),
  });

  const totalAportes = aportes.reduce((sum, a) => sum + a.valor, 0);
  const mediaAportes = totalAportes / aportes.length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const totalPercentual = formData.distribuicao.reduce((sum, d) => sum + d.percentual, 0);
    if (totalPercentual !== 100) {
      toast({
        title: "Erro na distribuição",
        description: "A soma dos percentuais deve ser igual a 100%",
        variant: "destructive",
      });
      return;
    }

    const valor = parseFloat(formData.valor);
    const newAporte: Aporte = {
      id: Date.now().toString(),
      data: formData.data,
      valor,
      distribuicao: formData.distribuicao
        .filter(d => d.percentual > 0)
        .map(d => ({
          tipo: d.tipo,
          percentual: d.percentual,
          valor: (d.percentual / 100) * valor,
        })),
    };

    setAportes([newAporte, ...aportes]);
    setFormData({
      data: "",
      valor: "",
      distribuicao: assetTypes.map(tipo => ({ tipo, percentual: 0 })),
    });
    setIsDialogOpen(false);
    
    toast({
      title: "Aporte registrado!",
      description: `Aporte de ${formatCurrency(valor)} foi registrado com sucesso.`,
    });
  };

  const updateDistribuicao = (tipo: string, percentual: number) => {
    setFormData({
      ...formData,
      distribuicao: formData.distribuicao.map(d => 
        d.tipo === tipo ? { ...d, percentual } : d
      ),
    });
  };

  const totalPercentual = formData.distribuicao.reduce((sum, d) => sum + d.percentual, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Controle de Aportes</h1>
          <p className="text-muted-foreground mt-1">
            Registre e acompanhe seus aportes mensais
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Novo Aporte
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">Registrar Aporte</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Data do Aporte</Label>
                  <Input
                    type="date"
                    value={formData.data}
                    onChange={(e) => setFormData({ ...formData, data: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Valor Total (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    value={formData.valor}
                    onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Distribuição por Classe</Label>
                  <span className={`text-sm font-medium ${
                    totalPercentual === 100 ? "text-success" : 
                    totalPercentual > 100 ? "text-destructive" : "text-muted-foreground"
                  }`}>
                    {totalPercentual}% / 100%
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  {formData.distribuicao.map((item) => (
                    <div key={item.tipo} className="flex items-center gap-2">
                      <Label className="text-sm min-w-[80px]">{item.tipo}</Label>
                      <Input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="0"
                        className="h-9"
                        value={item.percentual || ""}
                        onChange={(e) => updateDistribuicao(item.tipo, parseInt(e.target.value) || 0)}
                      />
                      <span className="text-sm text-muted-foreground">%</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit" disabled={totalPercentual !== 100}>
                  Registrar
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="stat-card animate-fade-in">
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Aportado</p>
              <p className="text-2xl font-bold text-foreground font-mono">
                {formatCurrency(totalAportes)}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "50ms" }}>
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <TrendingUp className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Média Mensal</p>
              <p className="text-2xl font-bold text-foreground font-mono">
                {formatCurrency(mediaAportes)}
              </p>
            </div>
          </div>
        </div>

        <div className="stat-card animate-fade-in" style={{ animationDelay: "100ms" }}>
          <div className="relative z-10 flex items-center gap-4">
            <div className="p-3 rounded-lg bg-primary/10">
              <Calendar className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total de Aportes</p>
              <p className="text-2xl font-bold text-foreground font-mono">
                {aportes.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "150ms" }}>
        <h3 className="text-lg font-semibold text-foreground mb-4">Histórico de Aportes</h3>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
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
                }}
                formatter={(value: number) => [formatCurrency(value), "Aporte"]}
              />
              <Bar 
                dataKey="valor" 
                fill="hsl(160, 84%, 39%)" 
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: "200ms" }}>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead>Data</TableHead>
              <TableHead className="text-right">Valor</TableHead>
              <TableHead>Distribuição</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {aportes.map((aporte) => (
              <TableRow key={aporte.id} className="border-border">
                <TableCell className="font-medium">
                  {new Date(aporte.data).toLocaleDateString("pt-BR", {
                    day: "2-digit",
                    month: "long",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell className="text-right font-mono font-medium text-primary">
                  {formatCurrency(aporte.valor)}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-2">
                    {aporte.distribuicao.map((d) => (
                      <span 
                        key={d.tipo}
                        className="px-2 py-1 rounded-md text-xs bg-secondary text-secondary-foreground"
                      >
                        {d.tipo}: {d.percentual}%
                      </span>
                    ))}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Aportes;
