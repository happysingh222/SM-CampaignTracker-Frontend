import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DashboardSummary } from "@/lib/api";
import { Target, TrendingUp, CheckCircle2, DollarSign, CreditCard, Wallet } from "lucide-react";

interface StatsCardsProps {
  summary: DashboardSummary | undefined;
  isLoading: boolean;
}

const StatsCards = ({ summary, isLoading }: StatsCardsProps) => {
  const stats = [
    {
      title: "Total Campaigns",
      value: summary?.total_campaigns ?? 0,
      icon: Target,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      title: "Active Campaigns",
      value: summary?.active_campaigns ?? 0,
      icon: TrendingUp,
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      title: "Completed",
      value: summary?.completed_campaigns ?? 0,
      icon: CheckCircle2,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      title: "Total Budget",
      value: `$${(summary?.total_budget ?? 0).toLocaleString()}`,
      icon: DollarSign,
      color: "text-yellow-500",
      bgColor: "bg-yellow-500/10",
    },
    {
      title: "Total Spent",
      value: `$${(summary?.total_spent ?? 0).toLocaleString()}`,
      icon: CreditCard,
      color: "text-red-500",
      bgColor: "bg-red-500/10",
    },
    {
      title: "Remaining",
      value: `$${(summary?.remaining_budget ?? 0).toLocaleString()}`,
      icon: Wallet,
      color: "text-emerald-500",
      bgColor: "bg-emerald-500/10",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <Card key={stat.title} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              {stat.title}
            </CardTitle>
            <div className={`p-2 rounded-lg ${stat.bgColor}`}>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </div>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="h-8 w-20 bg-muted animate-pulse rounded" />
            ) : (
              <div className="text-2xl font-bold">{stat.value}</div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default StatsCards;
