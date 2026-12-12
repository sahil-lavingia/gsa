import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';

import { Flash } from '../../components/motion';
import { Screen } from '../../components/screen';
import { Heading, IconTile, Sheet, Txt } from '../../components/ui';
import type { LogEntry } from '../../data';
import { useWallet } from '../../store';
import { C, type } from '../../theme';

const COLOR: Record<LogEntry['status'], string> = { Active: C.green, Shared: C.ink2, Declined: C.red, Expired: C.ink2, Ended: C.ink2 };

function Entry({ e, first, fresh }: { e: LogEntry; first: boolean; fresh: boolean }) {
  return (
    <View>
      <Flash on={fresh} />
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 12, paddingLeft: 16 }}>
        <View style={{ marginTop: 14 }}>
          <IconTile name={e.icon} />
        </View>
        <View style={{ flex: 1, paddingVertical: 12, paddingRight: 16, borderTopWidth: first ? 0 : 1, borderColor: C.hair, gap: 1 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
            <Txt style={[type(16, 21, 600), { flex: 1 }]}>{e.title}</Txt>
            <Txt style={type(13, 21, 600, COLOR[e.status])}>{e.status}</Txt>
          </View>
          <Txt style={type(14, 19, 400, '#3A4354')}>{e.what}</Txt>
          <Txt style={type(12.5, 17, 400, C.ink2)}>{e.meta}</Txt>
        </View>
      </View>
    </View>
  );
}

/** Each sample person has their own log, so switching person starts the list again. */
export default function Activity() {
  const { personaId } = useWallet();
  return <Log key={personaId} />;
}

function Log() {
  const { log } = useWallet();
  // Entries added since you last looked glow briefly, so you can see what your last action logged.
  const seen = useRef(new Set(log.map((e) => `${e.id}-${e.status}`)));
  const [fresh, setFresh] = useState<string[]>([]);
  useFocusEffect(
    useCallback(() => {
      const keys = log.map((e) => `${e.id}-${e.status}`);
      setFresh(keys.filter((k) => !seen.current.has(k)));
      keys.forEach((k) => seen.current.add(k));
    }, [log]),
  );
  const active = log.filter((e) => e.active);
  const past = log.filter((e) => !e.active);
  const list = (entries: LogEntry[]) => entries.map((e, i) => <Entry key={`${e.id}-${e.status}`} e={e} first={i === 0} fresh={fresh.includes(`${e.id}-${e.status}`)} />);
  return (
    <Screen title="Activity" tabs>
      <Heading mt={14}>Active</Heading>
      <Sheet>{active.length ? list(active) : <Txt style={[type(15, 21, 400, C.ink2), { padding: 16 }]}>Nothing is shared right now.</Txt>}</Sheet>
      <Heading mt={20}>Past</Heading>
      <Sheet>{list(past)}</Sheet>
    </Screen>
  );
}
