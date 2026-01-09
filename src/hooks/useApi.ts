import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, CampaignCreate, CampaignUpdate, PostCreate, PostUpdate, ExpenseCreate } from "@/lib/api";
import { toast } from "sonner";

// Campaigns
export const useCampaigns = () => {
  return useQuery({
    queryKey: ["campaigns"],
    queryFn: api.getCampaigns,
  });
};

export const useCampaign = (id: string) => {
  return useQuery({
    queryKey: ["campaign", id],
    queryFn: () => api.getCampaign(id),
    enabled: !!id,
  });
};

export const useCreateCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CampaignCreate) => api.createCampaign(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Campaign created successfully");
    },
    onError: () => toast.error("Failed to create campaign"),
  });
};

export const useUpdateCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CampaignUpdate }) =>
      api.updateCampaign(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Campaign updated successfully");
    },
    onError: () => toast.error("Failed to update campaign"),
  });
};

export const useDeleteCampaign = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteCampaign(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["campaigns"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      toast.success("Campaign deleted successfully");
    },
    onError: () => toast.error("Failed to delete campaign"),
  });
};

// Posts
export const usePosts = (campaignId?: string) => {
  return useQuery({
    queryKey: ["posts", campaignId],
    queryFn: () => api.getPosts(campaignId),
  });
};

export const useCreatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: PostCreate) => api.createPost(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Post created successfully");
    },
    onError: () => toast.error("Failed to create post"),
  });
};

export const useUpdatePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: PostUpdate }) =>
      api.updatePost(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Post updated successfully");
    },
    onError: () => toast.error("Failed to update post"),
  });
};

export const useDeletePost = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deletePost(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Post deleted successfully");
    },
    onError: () => toast.error("Failed to delete post"),
  });
};

// Expenses
export const useExpenses = (campaignId?: string) => {
  return useQuery({
    queryKey: ["expenses", campaignId],
    queryFn: () => api.getExpenses(campaignId),
  });
};

export const useCreateExpense = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: ExpenseCreate) => api.createExpense(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["campaignSpend"] });
      toast.success("Expense created successfully");
    },
    onError: () => toast.error("Failed to create expense"),
  });
};

export const useDeleteExpense = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteExpense(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      queryClient.invalidateQueries({ queryKey: ["campaignSpend"] });
      toast.success("Expense deleted successfully");
    },
    onError: () => toast.error("Failed to delete expense"),
  });
};

// Dashboard
export const useDashboardSummary = () => {
  return useQuery({
    queryKey: ["dashboard"],
    queryFn: api.getDashboardSummary,
  });
};

export const useCampaignSpend = () => {
  return useQuery({
    queryKey: ["campaignSpend"],
    queryFn: api.getCampaignSpend,
  });
};

// Third-party API - IP Address
export const useIPAddress = () => {
  return useQuery({
    queryKey: ["ipAddress"],
    queryFn: api.getIPAddress,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
