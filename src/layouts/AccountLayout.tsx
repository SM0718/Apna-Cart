import { Outlet, Link } from '@tanstack/react-router';
import { User, Package, MapPin, Heart, Bell, Settings, ChevronRight } from 'lucide-react';

const sidebarLinks = [
  { to: '/account/profile', label: 'Profile', icon: User },
  { to: '/account/orders', label: 'Orders', icon: Package },
  { to: '/account/addresses', label: 'Addresses', icon: MapPin },
  { to: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { to: '/account/notifications', label: 'Notifications', icon: Bell },
  { to: '/account/settings', label: 'Settings', icon: Settings },
];

export default function AccountLayout() {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container py-8 pt-24">
        <div className="mb-6">
          <h1 className="text-2xl font-semibold">My Account</h1>
          <p className="text-sm text-muted-foreground">Manage your profile and preferences</p>
        </div>
        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="hidden lg:block">
            <nav className="space-y-1">
              {sidebarLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  activeProps={{ className: 'bg-foreground/5 text-foreground' }}
                  className="flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                  <ChevronRight className="ml-auto h-4 w-4 opacity-50" />
                </Link>
              ))}
            </nav>
          </aside>
          <div className="min-h-[60vh]">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
