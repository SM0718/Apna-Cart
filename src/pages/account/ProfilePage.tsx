import { User, Mail, Phone, Calendar } from 'lucide-react';
import { useUserProfile } from '@/hooks/useQueryHooks';

export default function ProfilePage() {
  const { data: user } = useUserProfile();

  return (
    <div className="rounded-xl border border-border/50 p-6">
      <h2 className="text-lg font-semibold mb-6">Profile</h2>
      <div className="flex items-center gap-4 mb-6">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <User className="h-6 w-6 text-muted-foreground" />
        </div>
        <div>
          <p className="text-lg font-medium">{user?.name}</p>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
        </div>
      </div>
      <div className="space-y-4">
        <div className="flex items-center gap-3 text-sm">
          <Mail className="h-4 w-4 text-muted-foreground" /> {user?.email}
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Phone className="h-4 w-4 text-muted-foreground" /> {user?.phone || 'Not added'}
        </div>
        <div className="flex items-center gap-3 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" /> Joined{' '}
          {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : ''}
        </div>
      </div>
    </div>
  );
}
