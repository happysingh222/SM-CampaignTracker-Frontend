const API_BASE_URL = "https://sm-exp.vercel.app";

// Types based on OpenAPI schema
export interface CampaignSummary {
  id: string;
  name: string;
  platform: string;
  status: string;
  budget: number;
}

export interface CampaignResponse {
  id: string;
  name: string;
  platform: string;
  objective: string | null;
  budget: number;
  status: string;
  start_date: string | null;
  end_date: string | null;
  created_at: string;
  updated_at: string;
}

export interface CampaignCreate {
  name: string;
  platform: string;
  objective?: string | null;
  budget: number;
  status?: string;
  start_date?: string | null;
  end_date?: string | null;
}

export interface CampaignUpdate {
  name?: string | null;
  platform?: string | null;
  objective?: string | null;
  budget?: number | null;
  status?: string | null;
  start_date?: string | null;
  end_date?: string | null;
}

export interface PostResponse {
  id: string;
  campaign_id: string;
  title: string;
  content: string | null;
  status: string;
  scheduled_date: string | null;
  likes: number;
  comments: number;
  shares: number;
  created_at: string;
}

export interface PostCreate {
  campaign_id: string;
  title: string;
  content?: string | null;
  status?: string;
  scheduled_date?: string | null;
}

export interface PostUpdate {
  title?: string | null;
  content?: string | null;
  status?: string | null;
  scheduled_date?: string | null;
  likes?: number | null;
  comments?: number | null;
  shares?: number | null;
}

export interface ExpenseResponse {
  id: string;
  campaign_id: string;
  expense_type: string;
  amount: number;
  expense_date: string;
  created_at: string;
}

export interface ExpenseCreate {
  campaign_id: string;
  expense_type: string;
  amount: number;
  expense_date: string;
}

export interface DashboardSummary {
  total_campaigns: number;
  active_campaigns: number;
  completed_campaigns: number;
  total_budget: number;
  total_spent: number;
  remaining_budget: number;
}

export interface CampaignSpend {
  campaign_name: string;
  total_spent: number;
}

// API Functions
export const api = {
  // Campaigns
  getCampaigns: async (): Promise<CampaignSummary[]> => {
    const res = await fetch(`${API_BASE_URL}/campaigns`);
    if (!res.ok) throw new Error("Failed to fetch campaigns");
    return res.json();
  },

  getCampaign: async (id: string): Promise<CampaignResponse> => {
    const res = await fetch(`${API_BASE_URL}/campaigns/${id}`);
    if (!res.ok) throw new Error("Failed to fetch campaign");
    return res.json();
  },

  createCampaign: async (data: CampaignCreate): Promise<CampaignResponse> => {
    const res = await fetch(`${API_BASE_URL}/campaigns`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create campaign");
    return res.json();
  },

  updateCampaign: async (id: string, data: CampaignUpdate): Promise<{ message: string }> => {
    const res = await fetch(`${API_BASE_URL}/campaigns/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update campaign");
    return res.json();
  },

  deleteCampaign: async (id: string): Promise<{ message: string }> => {
    const res = await fetch(`${API_BASE_URL}/campaigns/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete campaign");
    return res.json();
  },

  // Posts
  getPosts: async (campaignId?: string): Promise<PostResponse[]> => {
    const url = campaignId
      ? `${API_BASE_URL}/posts?campaign_id=${campaignId}`
      : `${API_BASE_URL}/posts`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch posts");
    return res.json();
  },

  createPost: async (data: PostCreate): Promise<PostResponse> => {
    const res = await fetch(`${API_BASE_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create post");
    return res.json();
  },

  updatePost: async (id: string, data: PostUpdate): Promise<{ message: string }> => {
    const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update post");
    return res.json();
  },

  deletePost: async (id: string): Promise<{ message: string }> => {
    const res = await fetch(`${API_BASE_URL}/posts/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete post");
    return res.json();
  },

  // Expenses
  getExpenses: async (campaignId?: string): Promise<ExpenseResponse[]> => {
    const url = campaignId
      ? `${API_BASE_URL}/expenses?campaign_id=${campaignId}`
      : `${API_BASE_URL}/expenses`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch expenses");
    return res.json();
  },

  createExpense: async (data: ExpenseCreate): Promise<ExpenseResponse> => {
    const res = await fetch(`${API_BASE_URL}/expenses`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to create expense");
    return res.json();
  },

  deleteExpense: async (id: string): Promise<{ message: string }> => {
    const res = await fetch(`${API_BASE_URL}/expenses/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete expense");
    return res.json();
  },

  // Dashboard
  getDashboardSummary: async (): Promise<DashboardSummary> => {
    const res = await fetch(`${API_BASE_URL}/dashboard/summary`);
    if (!res.ok) throw new Error("Failed to fetch dashboard summary");
    return res.json();
  },

  getCampaignSpend: async (): Promise<CampaignSpend[]> => {
    const res = await fetch(`${API_BASE_URL}/dashboard/campaign-spend`);
    if (!res.ok) throw new Error("Failed to fetch campaign spend");
    return res.json();
  },

  // Third-party API - IP Address
  getIPAddress: async (): Promise<{ ip: string }> => {
    const res = await fetch("https://api.ipify.org?format=json");
    if (!res.ok) throw new Error("Failed to fetch IP address");
    return res.json();
  },
};
