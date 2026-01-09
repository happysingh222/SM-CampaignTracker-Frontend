import { LayoutDashboard } from "lucide-react";

const Header = () => {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary text-primary-foreground">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold">Social Media Campaign Manager</h1>
            <p className="text-sm text-muted-foreground">
              Manage campaigns, posts, and expenses
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
