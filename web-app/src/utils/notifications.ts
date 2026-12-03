export function triggerTestStudyNotification(
  studyGoal: string,
  showToast: (opts: { title: string; description?: string; variant?: 'success' | 'info' | 'warning' | 'error' }) => void
) {
  const goalLabel = studyGoal?.trim() || '25-min';
  const bodyText = `SYNAPSE AI Study Reminder: Time for your ${goalLabel} daily session!`;

  showToast({
    title: 'Study Reminder',
    description: bodyText,
    variant: 'info',
  });

  if (typeof window !== 'undefined' && 'Notification' in window) {
    if (Notification.permission === 'granted') {
      new Notification('SYNAPSE AI', { body: bodyText });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          new Notification('SYNAPSE AI', { body: bodyText });
        }
      });
    }
  }
}
