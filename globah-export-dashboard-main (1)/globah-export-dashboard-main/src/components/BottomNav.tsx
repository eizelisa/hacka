import { Home, ShoppingBag, Globe, User } from "lucide-react";

interface NavItem {
  icon: typeof Home;
  label: string;
  active?: boolean;
}

const BottomNav = () => {
  const navItems: NavItem[] = [
    { icon: Home, label: "Home", active: true },
    { icon: ShoppingBag, label: "My Shop" },
    { icon: Globe, label: "GloBah Connect" },
    { icon: User, label: "Profile" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card border-t border-border z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-all ${
                item.active
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
