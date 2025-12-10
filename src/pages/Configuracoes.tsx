import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Settings, 
  Moon, 
  Sun, 
  Bell, 
  Globe, 
  RefreshCw,
  Key,
  Plug,
  Shield,
  User,
  Save,
  Trash2
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface ApiConfig {
  id: string;
  name: string;
  service: string;
  apiKey: string;
  isActive: boolean;
}

const availableApis = [
  { value: "yahoo", label: "Yahoo Finance", description: "Cotações de ações internacionais" },
  { value: "alphavantage", label: "Alpha Vantage", description: "Dados de mercado em tempo real" },
  { value: "binance", label: "Binance", description: "Cotações de criptomoedas" },
  { value: "bcb", label: "Banco Central (BCB)", description: "Taxas e indicadores oficiais" },
  { value: "ipea", label: "IPEA Data", description: "Indicadores econômicos brasileiros" },
  { value: "exchangerate", label: "Exchange Rate API", description: "Cotações de câmbio" },
];

const Configuracoes = () => {
  const [theme, setTheme] = useState("dark");
  const [language, setLanguage] = useState("pt-BR");
  const [autoUpdate, setAutoUpdate] = useState(true);
  const [updateInterval, setUpdateInterval] = useState("15");
  const [notifications, setNotifications] = useState({
    priceAlerts: true,
    goalAlerts: true,
    maturityAlerts: true,
    weeklyReport: false,
  });

  const [apis, setApis] = useState<ApiConfig[]>([
    { id: "1", name: "Binance", service: "binance", apiKey: "********", isActive: true },
  ]);

  const [newApi, setNewApi] = useState({ service: "", apiKey: "" });

  const handleSaveSettings = () => {
    toast({
      title: "Configurações salvas",
      description: "Suas preferências foram atualizadas com sucesso.",
    });
  };

  const handleAddApi = () => {
    if (!newApi.service || !newApi.apiKey) {
      toast({
        title: "Preencha todos os campos",
        description: "Selecione um serviço e insira a chave da API.",
        variant: "destructive",
      });
      return;
    }

    const apiInfo = availableApis.find(a => a.value === newApi.service);
    setApis([
      ...apis,
      {
        id: Date.now().toString(),
        name: apiInfo?.label || newApi.service,
        service: newApi.service,
        apiKey: newApi.apiKey,
        isActive: true,
      }
    ]);

    setNewApi({ service: "", apiKey: "" });
    toast({
      title: "API conectada",
      description: `${apiInfo?.label} foi adicionada com sucesso.`,
    });
  };

  const handleRemoveApi = (id: string) => {
    setApis(apis.filter(api => api.id !== id));
    toast({
      title: "API removida",
      description: "A conexão foi removida com sucesso.",
    });
  };

  const toggleApiStatus = (id: string) => {
    setApis(apis.map(api => 
      api.id === id ? { ...api, isActive: !api.isActive } : api
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="animate-fade-in">
        <h1 className="text-3xl font-bold text-foreground">Configurações</h1>
        <p className="text-muted-foreground mt-1">
          Personalize sua experiência e conecte APIs externas
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* General Settings */}
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <Settings className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Configurações Gerais</h3>
          </div>

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {theme === "dark" ? (
                  <Moon className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Sun className="w-5 h-5 text-muted-foreground" />
                )}
                <div>
                  <p className="font-medium text-foreground">Tema</p>
                  <p className="text-sm text-muted-foreground">Escolha entre claro e escuro</p>
                </div>
              </div>
              <Select value={theme} onValueChange={setTheme}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Claro</SelectItem>
                  <SelectItem value="dark">Escuro</SelectItem>
                  <SelectItem value="system">Sistema</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Idioma</p>
                  <p className="text-sm text-muted-foreground">Idioma da interface</p>
                </div>
              </div>
              <Select value={language} onValueChange={setLanguage}>
                <SelectTrigger className="w-[130px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pt-BR">Português</SelectItem>
                  <SelectItem value="en-US">English</SelectItem>
                  <SelectItem value="es">Español</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="font-medium text-foreground">Atualização Automática</p>
                  <p className="text-sm text-muted-foreground">Atualizar cotações automaticamente</p>
                </div>
              </div>
              <Switch checked={autoUpdate} onCheckedChange={setAutoUpdate} />
            </div>

            {autoUpdate && (
              <div className="flex items-center justify-between pl-8">
                <p className="text-sm text-muted-foreground">Intervalo de atualização</p>
                <Select value={updateInterval} onValueChange={setUpdateInterval}>
                  <SelectTrigger className="w-[130px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5">5 minutos</SelectItem>
                    <SelectItem value="15">15 minutos</SelectItem>
                    <SelectItem value="30">30 minutos</SelectItem>
                    <SelectItem value="60">1 hora</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        </div>

        {/* Notifications */}
        <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Alertas e Notificações</h3>
          </div>

          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Alertas de Preço</p>
                <p className="text-sm text-muted-foreground">Notificar quando ativo subir/cair X%</p>
              </div>
              <Switch 
                checked={notifications.priceAlerts} 
                onCheckedChange={(v) => setNotifications({ ...notifications, priceAlerts: v })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Alertas de Meta</p>
                <p className="text-sm text-muted-foreground">Avisar quando meta não for atingida</p>
              </div>
              <Switch 
                checked={notifications.goalAlerts} 
                onCheckedChange={(v) => setNotifications({ ...notifications, goalAlerts: v })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Vencimento de Títulos</p>
                <p className="text-sm text-muted-foreground">Lembrete de títulos vencendo</p>
              </div>
              <Switch 
                checked={notifications.maturityAlerts} 
                onCheckedChange={(v) => setNotifications({ ...notifications, maturityAlerts: v })}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-foreground">Relatório Semanal</p>
                <p className="text-sm text-muted-foreground">Receber resumo por email</p>
              </div>
              <Switch 
                checked={notifications.weeklyReport} 
                onCheckedChange={(v) => setNotifications({ ...notifications, weeklyReport: v })}
              />
            </div>
          </div>
        </div>

        {/* API Connections */}
        <div className="lg:col-span-2 glass-card p-6 animate-fade-in" style={{ animationDelay: "200ms" }}>
          <div className="flex items-center gap-2 mb-6">
            <Plug className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold text-foreground">Integrações de API</h3>
          </div>

          {/* Add New API */}
          <div className="p-4 rounded-lg bg-secondary/50 mb-6">
            <p className="font-medium text-foreground mb-4">Conectar nova API</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Serviço</Label>
                <Select value={newApi.service} onValueChange={(v) => setNewApi({ ...newApi, service: v })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableApis.map((api) => (
                      <SelectItem key={api.value} value={api.value}>
                        <div>
                          <p>{api.label}</p>
                          <p className="text-xs text-muted-foreground">{api.description}</p>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Chave da API</Label>
                <Input
                  type="password"
                  placeholder="Cole sua chave aqui"
                  value={newApi.apiKey}
                  onChange={(e) => setNewApi({ ...newApi, apiKey: e.target.value })}
                />
              </div>
              <div className="flex items-end">
                <Button onClick={handleAddApi} className="w-full">
                  <Key className="w-4 h-4 mr-2" />
                  Conectar
                </Button>
              </div>
            </div>
          </div>

          {/* Connected APIs */}
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground mb-3">APIs Conectadas</p>
            {apis.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">
                Nenhuma API conectada. Adicione uma acima para começar.
              </p>
            ) : (
              apis.map((api) => (
                <div
                  key={api.id}
                  className="flex items-center justify-between p-4 rounded-lg bg-secondary/30"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${api.isActive ? "bg-success" : "bg-muted-foreground"}`} />
                    <div>
                      <p className="font-medium text-foreground">{api.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Chave: {api.apiKey.slice(0, 4)}****{api.apiKey.slice(-4)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Switch 
                      checked={api.isActive} 
                      onCheckedChange={() => toggleApiStatus(api.id)}
                    />
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => handleRemoveApi(api.id)}
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <Button onClick={handleSaveSettings} size="lg">
          <Save className="w-4 h-4 mr-2" />
          Salvar Configurações
        </Button>
      </div>
    </div>
  );
};

export default Configuracoes;
