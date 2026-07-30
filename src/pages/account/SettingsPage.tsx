import { useTheme } from '@/app/theme-provider';
import { cn } from '@/lib/utils';
import { Sun, Moon, Bell, Shield, Eye } from 'lucide-react';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-semibold">Settings</h2>

      <div className="rounded-xl border border-border/50 divide-y divide-border/50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            {theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            <div>
              <p className="text-sm font-medium">Appearance</p>
              <p className="text-xs text-muted-foreground">
                {theme === 'dark' ? 'Dark mode' : 'Light mode'}
              </p>
            </div>
          </div>
          <button
            onClick={toggleTheme}
            className="relative h-6 w-11 rounded-full bg-foreground/20 transition-colors"
          >
            <div
              className={cn(
                'absolute top-0.5 h-5 w-5 rounded-full bg-foreground transition-transform',
                theme === 'dark' ? 'translate-x-[22px]' : 'translate-x-0.5',
              )}
            />
          </button>
        </div>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <Bell className="h-4 w-4" />
            <div>
              <p className="text-sm font-medium">Push Notifications</p>
              <p className="text-xs text-muted-foreground">Receive order updates</p>
            </div>
          </div>
          <div className="h-6 w-11 rounded-full bg-foreground/20">
            <div className="h-5 w-5 translate-x-[22px] rounded-full bg-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
