import Button from '../../../components/ui/Button.jsx';
import ListRow from '../../../components/ui/ListRow.jsx';
import RollingNumber from '../../../components/ui/RollingNumber.jsx';
import Card from '../../../components/ui/Card.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import StateMessage from '../../../components/ui/StateMessage.jsx';
import { apiErrorMessage } from '../../../config/api.config.js';
import { formatDateTime } from '../../../lib/format.js';
import { useSessions } from '../api/account.api.js';

export default function SessionList() {
  const { data: sessions, isPending, isError, error, refetch } = useSessions();

  if (isPending) {
    return (
      <Card className="flex flex-col gap-4 p-4">
        <Skeleton className="h-10" />
        <Skeleton className="h-10" />
      </Card>
    );
  }
  if (isError) {
    return (
      <Card>
        <StateMessage
          icon="danger-triangle"
          title="Sessions did not load"
          body={apiErrorMessage(error)}
          action={
            <Button variant="secondary" icon="refresh" onClick={() => refetch()}>
              Try again
            </Button>
          }
        />
      </Card>
    );
  }
  if (sessions.length === 0) {
    return (
      <Card>
        <StateMessage icon="devices" title="No active sessions" />
      </Card>
    );
  }
  return (
    <section>
      <h2 className="mb-2 flex items-center gap-2 px-1 text-[15px] font-semibold">
        Active sessions <RollingNumber value={sessions.length} />
      </h2>
      <Card>
        <ul className="divide-y divide-line">
          {sessions.map((session, index) => (
            <ListRow
              key={session.id}
              index={index}
              icon="devices"
              title={session.userAgent || 'Unknown device'}
              meta={formatDateTime(session.lastActiveAt)}
              trailing={
                session.isCurrent && (
                  <span className="rounded-full bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                    This device
                  </span>
                )
              }
            />
          ))}
        </ul>
      </Card>
    </section>
  );
}
