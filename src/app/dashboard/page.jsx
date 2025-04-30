"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";

function StatisticCard(props) {
  const { title, value, trend, percentage, description } = props;
  return (
    <Card>
      <CardHeader className="space-y-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-2xl font-bold">{value}</div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <div className="flex items-center text-xs text-muted-foreground">
          {trend === "up" && <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />}
          {trend === "down" && <ArrowDownRight className="mr-1 h-3 w-3 text-red-500" />}
          {trend === "steady" && <div className="mr-1 h-3 w-3" />} {/* Placeholder for steady */}
          <span>{trend === "up" ? "Trending up" : trend === "down" ? "Down" : "Steady"} this month</span>
        </div>
        <div className="text-right text-xs text-muted-foreground">
          {trend === "up" && <span className="text-green-500">+</span>}
          {trend === "down" && <span className="text-red-500">-</span>}
          <span>{percentage}</span>
        </div>
        <div className="col-span-2 text-xs text-muted-foreground">{description}</div>
      </CardContent>
    </Card>
  );
}

function StatisticsOverview(props) {
  const { clientes, pedidos, produtos, crescimento } = props;
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatisticCard
        title="Clientes"
        value={clientes.value}
        trend={clientes.trend}
        percentage={clientes.percentage}
        description={clientes.description}
      />
      <StatisticCard
        title="Pedidos"
        value={pedidos.value}
        trend={pedidos.trend}
        percentage={pedidos.percentage}
        description={pedidos.description}
      />
      <StatisticCard
        title="Produtos"
        value={produtos.value}
        trend={produtos.trend}
        percentage={produtos.percentage}
        description={produtos.description}
      />
      <StatisticCard
        title="Crescimento"
        value={crescimento.value}
        trend={crescimento.trend}
        percentage={crescimento.percentage}
        description={crescimento.description}
      />
    </div>
  );
}

// Basic placeholder for the chart - you'll need a charting library like Chart.js
function VisitorsChartPlaceholder(props) {
  const { data } = props;
  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Total de Visitantes</CardTitle>
        <p className="text-xs text-muted-foreground">Total nos últimos 3 meses</p>
      </CardHeader>
      <CardContent className="h-40 flex items-center justify-center text-muted-foreground italic">
        {data ? (
          // Replace this with your actual chart component (e.g., using Chart.js)
          <div style={{ width: '100%', height: '100%', border: '1px solid #ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            Gráfico de Visitantes (Implemente com sua biblioteca de gráficos)
          </div>
        ) : (
          "Nenhum dado de visitante disponível."
        )}
      </CardContent>
      <div className="flex justify-end space-x-2 p-4">
        <button className="rounded-md border px-2 py-1 text-xs text-muted-foreground">Últimos 3 meses</button>
        <button className="rounded-md border px-2 py-1 text-xs text-muted-foreground">Últimos 30 dias</button>
        <button className="rounded-md border px-2 py-1 text-xs text-muted-foreground">Últimos 7 dias</button>
      </div>
    </Card>
  );
}

export function DashboardStatistics(props) {
  const {
    clientesData,
    pedidosData,
    produtosData,
    crescimentoData,
    visitorsChartData,
  } = props;
  return (
    <div className="space-y-4">
      <StatisticsOverview
        clientes={clientesData}
        pedidos={pedidosData}
        produtos={produtosData}
        crescimento={crescimentoData}
      />
      {visitorsChartData && <VisitorsChartPlaceholder data={visitorsChartData} />}
    </div>
  );
}

// Exemplo de como usar o componente em outra parte do seu código:
function MyDashboard() {
  const dashboardData = {
    clientesData: {
      value: "1,500",
      percentage: "+15%",
      trend: "up",
      description: "Novos clientes este mês",
    },
    pedidosData: {
      value: "2,800",
      percentage: "+5%",
      trend: "up",
      description: "Pedidos totais este mês",
    },
    produtosData: {
      value: "500",
      percentage: "-2%",
      trend: "down",
      description: "Produtos ativos no catálogo",
    },
    crescimentoData: {
      value: "7.2%",
      percentage: "+1.1%",
      trend: "up",
      description: "Taxa de crescimento mensal",
    },
    visitorsChartData: {
      labels: ["Abr 1", "Abr 5", "Abr 10", "Abr 15", "Abr 20", "Abr 25", "Abr 30"],
      datasets: [
        {
          label: "Visitantes",
          data: [200, 250, 220, 300, 320, 280, 350],
          backgroundColor: "rgba(14, 165, 233, 0.6)", // Tailwind's sky-500 with opacity
          borderColor: "rgba(14, 165, 233, 1)",
          borderWidth: 2,
          fill: true,
        },
      ],
    },
  };

  return (
    <div className="p-4">
      <DashboardStatistics {...dashboardData} />
    </div>
  );
}

export default MyDashboard;