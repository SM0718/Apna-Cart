import { Bell } from 'lucide-react';
import { notifications } from '@/data/constants';
import { cn } from '@/lib/utils';

export default function NotificationsPage() {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Notifications</h2>
      <div className="space-y-1">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={cn(
              'flex gap-3 rounded-xl p-4 transition-colors',
              n.read ? '' : 'bg-foreground/5',
            )}
          >
            <div
              className={cn(
                'flex h-8 w-8 items-center justify-center rounded-full',
                n.read ? 'bg-muted' : 'bg-accent/10',
              )}
            >
              <Bell className={cn('h-4 w-4', n.read ? 'text-muted-foreground' : 'text-accent')} />
            </div>
            <div className="flex-1 min-w-0">
              <p className={cn('text-sm', n.read ? 'text-muted-foreground' : 'font-medium')}>
                {n.title}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{n.message}</p>
              <p className="text-[10px] text-muted-foreground/60 mt-1">
                {new Date(n.createdAt).toLocaleDateString()}
              </p>
            </div>
            {!n.read && <span className="h-2 w-2 rounded-full bg-accent mt-2" />}
          </div>
        ))}
      </div>
    </div>
  );
}
