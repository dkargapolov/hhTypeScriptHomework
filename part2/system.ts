type UserNotification =
  | { type: 'success'; message: string; duration: number }
  | { type: 'error'; message: string; retry: boolean; errorCode: string }
  | { type: 'warning'; message: string };

const NOTIFICATION_CONFIG = {
  success: { icon: '✔️', color: '#4caf50' } as const,
  error: { icon: '❌', color: '#f44336' } as const,
  warning: { icon: '⚠️', color: '#ff9800' } as const
};

type NotificationConfig = typeof NOTIFICATION_CONFIG;

function renderNotification(n: UserNotification): string {
  switch (n.type) {
    case 'success':
      return `Success: ${n.message} for ${n.duration}ms. Icon: ${NOTIFICATION_CONFIG.success.icon}, Color: ${NOTIFICATION_CONFIG.success.color}`;
    case 'error':
      return `Error: ${n.message}. Retry: ${n.retry}. Error Code: ${n.errorCode}. Icon: ${NOTIFICATION_CONFIG.error.icon}, Color: ${NOTIFICATION_CONFIG.error.color}`;
    case 'warning':
      return `Warning: ${n.message}. Icon: ${NOTIFICATION_CONFIG.warning.icon}, Color: ${NOTIFICATION_CONFIG.warning.color}`;
    default:
      return assertNever(n);
  }
}

function assertNever(n: never): never {
  throw new Error(`Unhandled notification type: ${n}`);
}

function isErrorNotification(n: UserNotification): n is { type: 'error'; message: string; retry: boolean; errorCode: string } {
  return n.type === 'error';
}

type NotificationPreview = Pick<UserNotification, 'type' | 'message'>;

type NotificationWithoutMeta = Omit<{ type: 'error'; message: string; retry: boolean; errorCode: string }, 'errorCode'>;

type TrackedNotification = UserNotification & {
  id: string;
  createdAt: Date;
  readAt?: Date;
};

function getUnread(notifications: TrackedNotification[]): TrackedNotification[] {
  return notifications.filter(notification => !notification.readAt);
}

const notifications: TrackedNotification[] = [
  { type: 'success', message: 'Operation completed', duration: 2000, id: '1', createdAt: new Date() },
  { type: 'error', message: 'Something went wrong', retry: true, errorCode: '500', id: '2', createdAt: new Date() },
  { type: 'warning', message: 'Warning: low disk space', id: '3', createdAt: new Date(), readAt: new Date() }
];

const rendered = renderNotification(notifications[0]);
const errorNotifications = notifications.filter(isErrorNotification);
const unreadNotifications = getUnread(notifications);