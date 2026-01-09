import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Globe, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIPAddress } from "@/hooks/useApi";

const IPAddressCard = () => {
  const { data, isLoading, refetch, isFetching } = useIPAddress();

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium flex items-center gap-2">
          <Globe className="h-4 w-4" />
          Your IP Address
        </CardTitle>
        <Badge variant="secondary" className="text-xs">
          Third-Party API
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          {isLoading || isFetching ? (
            <div className="h-8 w-32 bg-muted animate-pulse rounded" />
          ) : (
            <code className="text-xl font-mono font-bold bg-muted px-3 py-1 rounded">
              {data?.ip ?? "Unknown"}
            </code>
          )}
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => refetch()}
            disabled={isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Fetched from api.ipify.org
        </p>
      </CardContent>
    </Card>
  );
};

export default IPAddressCard;
