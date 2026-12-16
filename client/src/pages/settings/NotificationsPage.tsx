import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { PageHeader } from '@/components/common/PageHeader';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useApp } from '@/contexts/AppContext';

export const NotificationsPage: React.FC = () => {
  const navigate = useNavigate();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useApp();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        subtitle="Court reminders, task updates, and fee alerts"
        actions={
          <Button size="sm" variant="outline" onClick={markAllNotificationsRead}>
            <CheckCheck className="h-3.5 w-3.5" /> Mark all as read
          </Button>
        }
      />

      <Card className="divide-y divide-[#E7E8EC]">
        {notifications.map((n) => (
          <div
            key={n.id}
            onClick={() => {
              markNotificationRead(n.id);
              if (n.link) navigate(n.link);
            }}
            className={`flex items-start justify-between gap-4 p-4 cursor-pointer transition-colors ${
              n.read ? 'bg-white hover:bg-[#F7F5F0]' : 'bg-[#F5EFE2]/50 hover:bg-[#F5EFE2]'
            }`}
          >
            <div className="flex items-start gap-3">
              <Bell className="mt-0.5 h-4 w-4 text-[#C6A56C]" />
              <div>
                <p className="text-sm font-semibold text-[#101D35]">{n.title}</p>
                <p className="mt-0.5 text-xs text-[#4A5568]">{n.description}</p>
                <p className="mt-1 text-[11px] text-[#778196]">{n.time}</p>
              </div>
            </div>
            <Badge variant={n.read ? 'secondary' : 'gold'}>{n.read ? 'Read' : 'New'}</Badge>
          </div>
        ))}
      </Card>
    </div>
  );
};
