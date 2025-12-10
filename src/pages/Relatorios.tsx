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
  FileText, 
  Download, 
  FileSpreadsheet, 
  Calendar,
  Filter,
  FileDown,
  Table,
  BarChart3
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

const mockReports = [
  { id: "1", name: "Relatório Mensal - Dezembro 2024", type: "mensal", date: "2024-12-01", size: "245 KB" },
  { id: "2", name: "Relatório Anual - 2024", type: "anual", date: "2024-12-31", size: "1.2 MB" },
  { id: "3", name: "Extrato de Aportes - 2024", type: "aportes", date: "2024-12-01", size: "156 KB" },
  { id: "4", name: "Análise de Rentabilidade Q4", type: "rentabilidade", date: "2024-10-01", size: "389 KB" },
];

const Relatorios = () => {
  const [reportType, setReportType] = useState("completo");
  const [dateRange, setDateRange] = useState({ start: "", end: "" });
  const [exportFormat, setExportFormat] = useState("pdf");

  const handleExport = (format: string, reportName?: string) => {
    toast({
      title: "Exportação iniciada",
      description: `Gerando ${reportName || "relatório"} em formato ${format.toUpperCase()}...`,
    });

    // Simulate export delay
    setTimeout(() => {
      toast({
        title: "Download pronto!",
        description: `Seu arquivo ${format.toUpperCase()} foi gerado com sucesso.`,
      });
    }, 2000);
  };

  const handleGenerateReport = () => {
    if (!dateRange.start || !dateRange.end) {
      toast({
        title: "Selecione o período",
        description: "Por favor, selecione as datas inicial e final.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Gerando relatório...",
      description: `Relatório ${reportType} de ${dateRange.start} a ${dateRange.end}`,
    });

    setTimeout(() => {
      handleExport(exportFormat, `Relatório ${reportType}`);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground">Relatórios</h1>
        <p className="text-muted-foreground mt-1">
          Gere e exporte relatórios detalhados dos seus investimentos
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Generator */}
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <FileText className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Gerar Relatório</h3>
          </div>

          <div className="space-y-5">
            <div className="space-y-2">
              <Label>Tipo de Relatório</Label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="completo">Relatório Completo</SelectItem>
                  <SelectItem value="mensal">Resumo Mensal</SelectItem>
                  <SelectItem value="anual">Relatório Anual</SelectItem>
                  <SelectItem value="aportes">Extrato de Aportes</SelectItem>
                  <SelectItem value="rentabilidade">Análise de Rentabilidade</SelectItem>
                  <SelectItem value="impostos">Relatório para IR</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Data Inicial</Label>
                <Input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange({ ...dateRange, start: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Data Final</Label>
                <Input
                  type="date"
                  value={dateRange.end}
                  onChange={(e) => setDateRange({ ...dateRange, end: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Formato de Exportação</Label>
              <Select value={exportFormat} onValueChange={setExportFormat}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="csv">CSV</SelectItem>
                  <SelectItem value="xlsx">Excel (XLSX)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button onClick={handleGenerateReport} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Gerar e Baixar
            </Button>
          </div>
        </div>

        {/* Quick Export */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => handleExport("pdf", "Posição Atual")}
              className="stat-card text-left hover:border-primary/50 transition-colors cursor-pointer animate-fade-in"
              style={{ animationDelay: "150ms" }}
            >
              <div className="relative z-10 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-destructive/10">
                  <FileText className="w-6 h-6 text-destructive" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Exportar PDF</p>
                  <p className="text-sm text-muted-foreground">Posição atual completa</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleExport("csv", "Dados Brutos")}
              className="stat-card text-left hover:border-primary/50 transition-colors cursor-pointer animate-fade-in"
              style={{ animationDelay: "200ms" }}
            >
              <div className="relative z-10 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-success/10">
                  <Table className="w-6 h-6 text-success" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Exportar CSV</p>
                  <p className="text-sm text-muted-foreground">Dados para análise</p>
                </div>
              </div>
            </button>

            <button
              onClick={() => handleExport("xlsx", "Planilha Excel")}
              className="stat-card text-left hover:border-primary/50 transition-colors cursor-pointer animate-fade-in"
              style={{ animationDelay: "250ms" }}
            >
              <div className="relative z-10 flex items-start gap-4">
                <div className="p-3 rounded-lg bg-chart-2/10">
                  <FileSpreadsheet className="w-6 h-6 text-chart-2" />
                </div>
                <div>
                  <p className="font-medium text-foreground">Exportar Excel</p>
                  <p className="text-sm text-muted-foreground">Planilha formatada</p>
                </div>
              </div>
            </button>
          </div>

          {/* Recent Reports */}
          <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "300ms" }}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Relatórios Recentes</h3>
              <Button variant="ghost" size="sm">
                <Filter className="w-4 h-4 mr-2" />
                Filtrar
              </Button>
            </div>

            <div className="space-y-3">
              {mockReports.map((report) => (
                <div
                  key={report.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      {report.type === "rentabilidade" ? (
                        <BarChart3 className="w-5 h-5 text-primary" />
                      ) : (
                        <FileText className="w-5 h-5 text-primary" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{report.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(report.date).toLocaleDateString("pt-BR")} • {report.size}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleExport("pdf", report.name)}>
                      <FileDown className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Import Section */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "350ms" }}>
        <div className="flex items-center gap-2 mb-6">
          <FileSpreadsheet className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold text-foreground">Importar Dados</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <FileSpreadsheet className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium text-foreground">Importar Excel</p>
            <p className="text-sm text-muted-foreground mt-1">.xlsx, .xls</p>
          </div>

          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Table className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="font-medium text-foreground">Importar CSV</p>
            <p className="text-sm text-muted-foreground mt-1">.csv</p>
          </div>

          <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <svg className="w-10 h-10 text-muted-foreground mx-auto mb-3" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 7.41L12 0 4.41 7.41 5.83 8.83 11 3.66V14h2V3.66l5.17 5.17 1.42-1.42zM5 20v2h14v-2H5z"/>
            </svg>
            <p className="font-medium text-foreground">Google Sheets</p>
            <p className="text-sm text-muted-foreground mt-1">Conectar via API</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Relatorios;
