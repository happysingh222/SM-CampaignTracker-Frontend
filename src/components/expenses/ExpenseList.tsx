import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useExpenses, useDeleteExpense, useCampaigns } from "@/hooks/useApi";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import ExpenseDialog from "./ExpenseDialog";

const ExpenseList = () => {
  const { data: expenses, isLoading } = useExpenses();
  const { data: campaigns } = useCampaigns();
  const deleteExpense = useDeleteExpense();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const getCampaignName = (campaignId: string) => {
    const campaign = campaigns?.find((c) => c.id === campaignId);
    return campaign?.name ?? "Unknown Campaign";
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteExpense.mutateAsync(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Expenses</CardTitle>
        <Button onClick={() => setDialogOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Expense
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-muted animate-pulse rounded" />
            ))}
          </div>
        ) : !expenses || expenses.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No expenses found. Add your first expense!
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Campaign</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {expenses.map((expense) => (
                  <TableRow key={expense.id}>
                    <TableCell className="font-medium">
                      {getCampaignName(expense.campaign_id)}
                    </TableCell>
                    <TableCell>{expense.expense_type}</TableCell>
                    <TableCell>
                      {new Date(expense.expense_date).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${expense.amount.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(expense.id)}
                        disabled={deletingId === expense.id}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
      <ExpenseDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </Card>
  );
};

export default ExpenseList;
