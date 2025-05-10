"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/service/firebase";
import { getVisitorStats } from "@/service/analytics";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

// Registra os componentes necessários do Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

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
          {trend === "steady" && <div className="mr-1 h-3 w-3" />}
          <span>{trend === "up" ? "Aumentando" : trend === "down" ? "Diminuindo" : "Estável"} este mês</span>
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
  const { clientes, pedidos, produtos, visitantes } = props;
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
        title="Visitantes"
        value={visitantes.value}
        trend={visitantes.trend}
        percentage={visitantes.percentage}
        description={visitantes.description}
      />
    </div>
  );
}

function VisitorsChart({ data }) {
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    interaction: {
      mode: 'nearest',
      axis: 'x',
      intersect: false
    },
  };

  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: 'Visitantes',
        data: data.datasets[0].data,
        borderColor: 'rgb(14, 165, 233)',
        backgroundColor: 'rgba(14, 165, 233, 0.1)',
        fill: true,
        tension: 0.4,
      },
    ],
  };

  return (
    <Card className="mt-4">
      <CardHeader>
        <CardTitle className="text-sm font-medium">Total de Visitantes</CardTitle>
        <p className="text-xs text-muted-foreground">Total nos últimos 30 dias</p>
      </CardHeader>
      <CardContent className="h-[300px]">
        <Line options={chartOptions} data={chartData} />
      </CardContent>
    </Card>
  );
}

export function DashboardStatistics(props) {
  const {
    clientesData,
    pedidosData,
    produtosData,
    visitantesData,
    visitorsChartData,
  } = props;
  return (
    <div className="space-y-4">
      <StatisticsOverview
        clientes={clientesData}
        pedidos={pedidosData}
        produtos={produtosData}
        visitantes={visitantesData}
      />
      {visitorsChartData && <VisitorsChart data={visitorsChartData} />}
    </div>
  );
}

function MyDashboard() {
  const [dashboardData, setDashboardData] = useState({
    clientesData: {
      value: "0",
      percentage: "0%",
      trend: "steady",
      description: "Total de clientes cadastrados",
    },
    pedidosData: {
      value: "0",
      percentage: "0%",
      trend: "steady",
      description: "Total de pedidos realizados",
    },
    produtosData: {
      value: "0",
      percentage: "0%",
      trend: "steady",
      description: "Produtos ativos no catálogo",
    },
    visitantesData: {
      value: "0",
      percentage: "0%",
      trend: "steady",
      description: "Visitantes do site",
    },
    visitorsChartData: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Buscar usuários
        const usersSnapshot = await getDocs(collection(db, "users"));
        const totalUsers = usersSnapshot.size;

        // Buscar produtos
        const productsSnapshot = await getDocs(collection(db, "products"));
        const totalProducts = productsSnapshot.size;

        // Buscar estatísticas de visitantes
        const visitorStats = await getVisitorStats();
        const totalVisits = visitorStats.totalVisits || 0;

        // Preparar dados do gráfico
        const last30Days = Array.from({ length: 30 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - i);
          return date.toISOString().split('T')[0];
        }).reverse();

        const dailyVisits = visitorStats.dailyVisits || {};
        const chartData = {
          labels: last30Days.map(date => {
            const d = new Date(date);
            return `${d.getDate()}/${d.getMonth() + 1}`;
          }),
          datasets: [
            {
              label: "Visitantes",
              data: last30Days.map(date => dailyVisits[date] || 0),
              backgroundColor: "rgba(14, 165, 233, 0.6)",
              borderColor: "rgba(14, 165, 233, 1)",
              borderWidth: 2,
              fill: true,
            },
          ],
        };

        // Calcular tendências
        const calculateTrend = (current, previous) => {
          if (!previous) return "steady";
          const diff = ((current - previous) / previous) * 100;
          if (diff > 5) return "up";
          if (diff < -5) return "down";
          return "steady";
        };

        // Calcular porcentagem de mudança
        const calculatePercentage = (current, previous) => {
          if (!previous) return "0%";
          const diff = ((current - previous) / previous) * 100;
          return `${diff > 0 ? "+" : ""}${diff.toFixed(1)}%`;
        };

        setDashboardData({
          clientesData: {
            value: totalUsers.toString(),
            percentage: "0%",
            trend: "steady",
            description: "Total de clientes cadastrados",
          },
          pedidosData: {
            value: "0",
            percentage: "0%",
            trend: "steady",
            description: "Total de pedidos realizados",
          },
          produtosData: {
            value: totalProducts.toString(),
            percentage: "0%",
            trend: "steady",
            description: "Produtos ativos no catálogo",
          },
          visitantesData: {
            value: totalVisits.toString(),
            percentage: "0%",
            trend: "steady",
            description: "Visitantes do site",
          },
          visitorsChartData: chartData,
        });
      } catch (error) {
        console.error("Erro ao buscar dados do dashboard:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="p-4">
      <DashboardStatistics {...dashboardData} />
    </div>
  );
}

export default MyDashboard;