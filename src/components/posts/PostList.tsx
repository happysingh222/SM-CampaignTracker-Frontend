import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { usePosts, useDeletePost, useCampaigns } from "@/hooks/useApi";
import { Plus, Trash2, Heart, MessageCircle, Share2 } from "lucide-react";
import { useState } from "react";
import PostDialog from "./PostDialog";

const getStatusColor = (status: string) => {
  switch (status.toLowerCase()) {
    case "published":
      return "bg-green-500/10 text-green-600 border-green-500/20";
    case "scheduled":
      return "bg-blue-500/10 text-blue-600 border-blue-500/20";
    case "draft":
      return "bg-gray-500/10 text-gray-600 border-gray-500/20";
    default:
      return "bg-gray-500/10 text-gray-600 border-gray-500/20";
  }
};

const PostList = () => {
  const { data: posts, isLoading } = usePosts();
  const { data: campaigns } = useCampaigns();
  const deletePost = useDeletePost();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const getCampaignName = (campaignId: string) => {
    const campaign = campaigns?.find((c) => c.id === campaignId);
    return campaign?.name ?? "Unknown Campaign";
  };

  const handleDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await deletePost.mutateAsync(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Posts</CardTitle>
        <Button onClick={() => setDialogOpen(true)} size="sm">
          <Plus className="h-4 w-4 mr-2" />
          Add Post
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-24 bg-muted animate-pulse rounded" />
            ))}
          </div>
        ) : !posts || posts.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No posts found. Create your first post!
          </div>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="border rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold">{post.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {getCampaignName(post.campaign_id)}
                    </p>
                    {post.content && (
                      <p className="text-sm mt-2 line-clamp-2">{post.content}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={getStatusColor(post.status)}>
                      {post.status}
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDelete(post.id)}
                      disabled={deletingId === post.id}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  </div>
                </div>
                <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Heart className="h-4 w-4" />
                    {post.likes}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageCircle className="h-4 w-4" />
                    {post.comments}
                  </span>
                  <span className="flex items-center gap-1">
                    <Share2 className="h-4 w-4" />
                    {post.shares}
                  </span>
                  {post.scheduled_date && (
                    <span className="ml-auto">
                      Scheduled: {new Date(post.scheduled_date).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
      <PostDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </Card>
  );
};

export default PostList;
