import { Text, View } from 'react-native';

import { Heading, Icon, Screen, Sheet, Tile } from '../components/ui';
import { useWallet, type LogEntry } from '../store';
import { C, type } from '../theme';

const COLOR: Record<LogEntry['status'], string> = { Active: C.green, Shared: C.ink2, Declined: C.red, Expired: C.ink2, Ended: C.ink2 };

function Entry({ e, first }: { e: LogEntry; first: boolean }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingLeft: 16 }}>
      <View style={{ marginTop: 14 }}>
        <Tile>
          <Icon name={e.icon} size={22} color="#1B3A6B" />
        </Tile>
      </View>
      <View style={{ flex: 1, paddingVertical: 12, paddingRight: 16, borderTopWidth: first ? 0 : 1, borderColor: C.hair, gap: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
          <Text style={[type(16, 21, 600), { flex: 1 }]}>{e.title}</Text>
          <Text style={type(13, 21, 600, COLOR[e.status])}>{e.status}</Text>
        </View>
        <Text style={type(14, 19, 400, '#3A4354')}>{e.what}</Text>
        <Text style={type(12.5, 17, 400, C.ink2)}>{e.meta}</Text>
      </View>
    </View>
  );
}

export default function Activity() {
  const { log } = useWallet();
  const active = log.filter((e) => e.active);
  const past = log.filter((e) => !e.active);
  return (
    <Screen title="Activity" tabs>
      <Heading mt={14}>Active</Heading>
      <Sheet>
        {active.map((e, i) => (
          <Entry key={e.id} e={e} first={i === 0} />
        ))}
      </Sheet>
      <Heading mt={20}>Past</Heading>
      <Sheet>
        {past.map((e, i) => (
          <Entry key={e.id} e={e} first={i === 0} />
        ))}
      </Sheet>
    </Screen>
  );
}
