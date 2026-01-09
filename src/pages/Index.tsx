import Header from "@/components/layout/Header";
import StatsCards from "@/components/dashboard/StatsCards";
import SpendChart from "@/components/dashboard/SpendChart";
import BudgetPieChart from "@/components/dashboard/BudgetPieChart";
import IPAddressCard from "@/components/dashboard/IPAddressCard";
import CampaignList from "@/components/campaigns/CampaignList";
import PostList from "@/components/posts/PostList";
import ExpenseList from "@/components/expenses/ExpenseList";
import { useDashboardSummary, useCampaignSpend } from "@/hooks/useApi";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const Index = () => {
  const { data: summary, isLoading: summaryLoading } = useDashboardSummary();
  const { data: spendData, isLoading: spendLoading } = useCampaignSpend();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        {/* Stats Overview */}
        <StatsCards summary={summary} isLoading={summaryLoading} />
        
        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <SpendChart data={spendData} isLoading={spendLoading} />
          <BudgetPieChart summary={summary} isLoading={summaryLoading} />
        </div>

        {/* IP Address Card - Third Party API Integration */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <IPAddressCard />
        </div>

        {/* Tabbed Data Management */}
        <Tabs defaultValue="campaigns" className="space-y-4">
          <TabsList>
            <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
          </TabsList>
          
          <TabsContent value="campaigns">
            <CampaignList />
          </TabsContent>
          
          <TabsContent value="posts">
            <PostList />
          </TabsContent>
          
          <TabsContent value="expenses">
            <ExpenseList />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default Index;
