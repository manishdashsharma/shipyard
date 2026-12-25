import { Text, View } from 'react-native';
import CapsuleButton from '../../../components/ui/CapsuleButton.jsx';
import Card from '../../../components/ui/Card.jsx';
import ListGroup from '../../../components/ui/ListGroup.jsx';
import ListRow from '../../../components/ui/ListRow.jsx';
import RollingNumber from '../../../components/ui/RollingNumber.jsx';
import Skeleton from '../../../components/ui/Skeleton.jsx';
import StateMessage from '../../../components/ui/StateMessage.jsx';
import { apiErrorMessage } from '../../../config/api.config.js';
import { formatDateTime } from '../../../lib/format.js';
import { useSessions } from '../api/account.api.js';

export default function SessionList() {
  const { data: sessions, isPending, isError, error, refetch } = useSessions();

  if (isPending) {
    return (
      <Card className="gap-4 p-4">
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
        >
          <CapsuleButton variant="secondary" icon="refresh" title="Try again" onPress={refetch} />
        </StateMessage>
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
    <View className="gap-2">
      <View className="flex-row items-center gap-1.5 px-1">
        <Text className="font-sans-semibold text-headline text-ink">Active sessions</Text>
        <RollingNumber
          value={sessions.length}
          line={21}
          className="font-sans-semibold text-headline text-ink"
        />
      </View>
      <ListGroup>
        {sessions.map((session, index) => (
          <ListRow
            key={session.id}
            index={index}
            icon="devices"
            title={session.userAgent || 'Unknown device'}
            meta={formatDateTime(session.lastActiveAt)}
          />
        ))}
      </ListGroup>
    </View>
  );
}
