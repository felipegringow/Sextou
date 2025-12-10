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
import { Plus, Search, Filter, ArrowUpDown, Pencil, Trash2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

interface Investment {
  id: string;
  tipo: string;
  nome: string;
  dataCompra: string;
  quantidade: number;
  precoCompra: number;
  taxas: number;
  valorAtual: number;
}

const mockInvestments: Investment[] = [
  { id: "1", tipo: "Ações", nome: "PETR4", dataCompra: "2024-01-15", quantidade: 100, precoCompra: 35.50, taxas: 10, valorAtual: 42.30 },
  { id: "2", tipo: "FIIs", nome: "MXRF11", dataCompra: "2024-02-20", quantidade: 50, precoCompra: 10.20, taxas: 5, valorAtual: 11.50 },
  { id: "3", tipo: "Cripto", nome: "Bitcoin", dataCompra: "2024-03-10", quantidade: 0.05, precoCompra: 250000, taxas: 50, valorAtual: 520000 },
  { id: "4", tipo: "ETF", nome: "IVVB11", dataCompra: "2024-04-05", quantidade: 30, precoCompra: 280, taxas: 15, valorAtual: 310 },
  { id: "5", tipo: "Renda Fixa", nome: "CDB Banco X", dataCompra: "2024-05-01", quantidade: 1, precoCompra: 10000, taxas: 0, valorAtual: 10850 },
  { id: "6", tipo: "Tesouro Direto", nome: "Tesouro IPCA+ 2029", dataCompra: "2024-06-15", quantidade: 2, precoCompra: 3500, taxas: 0, valorAtual: 3720 },
];

const investmentTypes = [
  "Ações",
  "FIIs",
  "Cripto",
  "ETF",
  "Renda Fixa",
  "Tesouro Direto",
];

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

const Investimentos = () => {
  const [investments, setInvestments] = useState<Investment[]>(mockInvestments);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");
  const [sortField, setSortField] = useState<keyof Investment | null>(null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  
  const [formData, setFormData] = useState({
    tipo: "",
    nome: "",
    dataCompra: "",
    quantidade: "",
    precoCompra: "",
    taxas: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newInvestment: Investment = {
      id: Date.now().toString(),
      tipo: formData.tipo,
      nome: formData.nome,
      dataCompra: formData.dataCompra,
      quantidade: parseFloat(formData.quantidade),
      precoCompra: parseFloat(formData.precoCompra),
      taxas: parseFloat(formData.taxas) || 0,
      valorAtual: parseFloat(formData.precoCompra),
    };

    setInvestments([...investments, newInvestment]);
    setFormData({ tipo: "", nome: "", dataCompra: "", quantidade: "", precoCompra: "", taxas: "" });
    setIsDialogOpen(false);
    
    toast({
      title: "Investimento cadastrado!",
      description: `${formData.nome} foi adicionado ao seu portfólio.`,
    });
  };

  const handleSort = (field: keyof Investment) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleDelete = (id: string) => {
    setInvestments(investments.filter(inv => inv.id !== id));
    toast({
      title: "Investimento removido",
      description: "O investimento foi removido do seu portfólio.",
    });
  };

  const filteredInvestments = investments
    .filter(inv => 
      (filterType === "all" || inv.tipo === filterType) &&
      (inv.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
       inv.tipo.toLowerCase().includes(searchTerm.toLowerCase()))
    )
    .sort((a, b) => {
      if (!sortField) return 0;
      const aVal = a[sortField];
      const bVal = b[sortField];
      if (typeof aVal === "string" && typeof bVal === "string") {
        return sortDirection === "asc" ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      if (typeof aVal === "number" && typeof bVal === "number") {
        return sortDirection === "asc" ? aVal - bVal : bVal - aVal;
      }
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Investimentos</h1>
          <p className="text-muted-foreground mt-1">
            Gerencie seus ativos e acompanhe seu portfólio
          </p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Novo Investimento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px] bg-card border-border">
            <DialogHeader>
              <DialogTitle className="text-foreground">Cadastrar Investimento</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tipo de Investimento</Label>
                  <Select 
                    value={formData.tipo} 
                    onValueChange={(value) => setFormData({ ...formData, tipo: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      {investmentTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Nome do Ativo</Label>
                  <Input
                    placeholder="Ex: PETR4"
                    value={formData.nome}
                    onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Data de Compra</Label>
                  <Input
                    type="date"
                    value={formData.dataCompra}
                    onChange={(e) => setFormData({ ...formData, dataCompra: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Quantidade</Label>
                  <Input
                    type="number"
                    step="any"
                    placeholder="0"
                    value={formData.quantidade}
                    onChange={(e) => setFormData({ ...formData, quantidade: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Preço de Compra (R$)</Label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    value={formData.precoCompra}
                    onChange={(e) => setFormData({ ...formData, precoCompra: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label>Taxas (R$) - Opcional</Label>
                  <Input
                    type="number"
                    step="0.01"
                    placeholder="0,00"
                    value={formData.taxas}
                    onChange={(e) => setFormData({ ...formData, taxas: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">Cadastrar</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar por nome ou tipo..."
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-full sm:w-[180px]">
              <Filter className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Filtrar por tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os tipos</SelectItem>
              {investmentTypes.map((type) => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Table */}
      <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: "200ms" }}>
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead 
                className="cursor-pointer hover:text-foreground"
                onClick={() => handleSort("tipo")}
              >
                <div className="flex items-center gap-1">
                  Tipo <ArrowUpDown className="w-3 h-3" />
                </div>
              </TableHead>
              <TableHead 
                className="cursor-pointer hover:text-foreground"
                onClick={() => handleSort("nome")}
              >
                <div className="flex items-center gap-1">
                  Ativo <ArrowUpDown className="w-3 h-3" />
                </div>
              </TableHead>
              <TableHead>Data Compra</TableHead>
              <TableHead className="text-right">Qtd</TableHead>
              <TableHead className="text-right">Preço Compra</TableHead>
              <TableHead className="text-right">Valor Atual</TableHead>
              <TableHead className="text-right">Rentabilidade</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredInvestments.map((investment) => {
              const totalInvested = investment.quantidade * investment.precoCompra + investment.taxas;
              const currentValue = investment.quantidade * investment.valorAtual;
              const rentabilidade = ((currentValue - totalInvested) / totalInvested) * 100;

              return (
                <TableRow key={investment.id} className="border-border">
                  <TableCell>
                    <span className="px-2 py-1 rounded-md text-xs font-medium bg-primary/10 text-primary">
                      {investment.tipo}
                    </span>
                  </TableCell>
                  <TableCell className="font-medium">{investment.nome}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {new Date(investment.dataCompra).toLocaleDateString("pt-BR")}
                  </TableCell>
                  <TableCell className="text-right font-mono">{investment.quantidade}</TableCell>
                  <TableCell className="text-right font-mono">
                    {formatCurrency(investment.precoCompra)}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatCurrency(currentValue)}
                  </TableCell>
                  <TableCell className="text-right">
                    <span className={`font-mono font-medium ${
                      rentabilidade >= 0 ? "text-success" : "text-destructive"
                    }`}>
                      {rentabilidade >= 0 ? "+" : ""}{rentabilidade.toFixed(2)}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="h-8 w-8 text-destructive hover:text-destructive"
                        onClick={() => handleDelete(investment.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Investimentos;
