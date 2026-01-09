import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { CampaignSummary } from "@/lib/api";
import { useCampaigns, useDeleteCampaign } from "@/hooks/useApi";
import { Plus, Trash2, Edit, X } from "lucide-react";
import { useState } from "react";
import CampaignDialog from "./CampaignDialog";

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "active":
      return "bg-green-500/10 text-green-600 border-green-500/20";
    case "completed":
      return "bg-blue-500/10 text-blue-600 border-blue-500/20";
    case "planned":
      return "bg-yellow-500/10 text-yellow-600 border-yellow-500/20";
    case "paused":
      return "bg-orange-500/10 text-orange-600 border-orange-500/20";
    default:
      return "bg-gray-500/10 text-gray-600 border-gray-500/20";
  }
};

const getPlatformColor = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "facebook":
      return "bg-blue-600";
    case "instagram":
      return "bg-gradient-to-r from-purple-500 to-pink-500";
    case "twitter":
    case "x":
      return "bg-black";
    case "linkedin":
      return "bg-blue-700";
    case "tiktok":
      return "bg-black";
    default:
      return "bg-gray-500";
  }
};

const CampaignList = () => {
  const { data: campaigns, isLoading } = useCampaigns();
  const deleteCampaign = useDeleteCampaign();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCampaign, setEditingCampaign] = useState<CampaignSummary | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleEdit = (campaign: CampaignSummary) => {
    setEditingCampaign(campaign);
    setDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingCampaign(null);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deleteCampaign.mutateAsync(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Campaigns</CardTitle>
        <Button onClick={handleAdd} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Campaign
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-12 bg-muted animate-pulse rounded" />
            ))}
          </div>
        ) : !campaigns || campaigns.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No campaigns found. Create your first campaign!
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Platform</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Budget</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {campaigns.map((campaign) => (
                  <TableRow key={campaign.id}>
                    <TableCell className="font-medium">{campaign.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`${getPlatformColor(campaign.platform)} text-white border-0 pr-1`}>
                        {campaign.platform}
                        <button
                          onClick={() => handleDelete(campaign.id)}
                          disabled={deletingId === campaign.id}
                          className="ml-1 hover:bg-white/20 rounded-full p-0.5"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`${getStatusColor(campaign.status)} pr-1`}>
                        {campaign.status}
                        <button
                          onClick={() => handleDelete(campaign.id)}
                          disabled={deletingId === campaign.id}
                          className="ml-1 hover:bg-black/10 rounded-full p-0.5"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      ${campaign.budget.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleEdit(campaign)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(campaign.id)}
                          disabled={deletingId === campaign.id}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
      <CampaignDialog 
        open={dialogOpen} 
        onOpenChange={setDialogOpen} 
        campaign={editingCampaign}
      />
    </Card>
  );
};

export default CampaignList;
