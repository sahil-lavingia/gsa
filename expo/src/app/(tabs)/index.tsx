import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { FullCard } from '../../components/cards';
import { Avatar, Button } from '../../components/glass';
import { Screen } from '../../components/screen';
import { PeekStack } from '../../components/stack';
import { Txt } from '../../components/ui';
import { useFrame } from '../../frame';
import { usePersona, useWallet } from '../../store';
import { C, onDenim, type } from '../../theme';

// Everything on the wallet that is not the stack of tucked cards, in points: the top bar, title, the full card,
// the pocket and the tab bar. What is left decides how much of each tucked card can show.
const FIXED = 568;

export default function Wallet() {
  const person = usePersona();
  const { opening, delegates } = useWallet();
  const frame = useFrame();
  const insets = useSafeAreaInsets();

  // The opening plays again when the person changes or a replay is asked for, but only once the wallet is back in view.
  const want = `${person.id}-${opening}`;
  const [playing, setPlaying] = useState(want);
  useFocusEffect(useCallback(() => setPlaying(want), [want]));

  const count = person.cards.length;
  const room = frame.height - Math.max(insets.top, 10) - Math.max(insets.bottom, 14) - FIXED - 12;
  // On a short screen the full card loses its row of details and the count line goes, which frees 100 points.
  const compact = room / count < 30;
  const step = Math.round(Math.max(28, Math.min(48, (room + (compact ? 100 : 0)) / count)));

  return (
    <Screen
      key={playing}
      title="Wallet"
      tabs
      right={<Avatar initials={person.initials} onPress={() => router.push('/account')} />}
      stack={<PeekStack ids={person.cards} step={step} />}
      card={<FullCard arrive="drop" delay={140} stamp quietStamp compact={compact} tilt="free" onPress={() => router.push('/person')} pressLabel="Verified person. Open the details." bg={C.cardWhite} ink stripe title="Verified person" label="Name" value={person.name} labelColor={C.ink2} fields={[['Assurance', 'IAL2'], ['Issued by', 'GSA'], ['Valid thru', '12 / 2031']]} />}
      actions={
        <>
          <Button label="Add a credential or relationship" icon="plus" onPress={() => router.push('/delegates')} />
          {compact ? null : (
            <Txt style={[type(13, 18, 400, C.soft), onDenim, { textAlign: 'center' }]}>
              {person.summary}
              {delegates.length ? ` · ${delegates.length} acting for you` : ''}
            </Txt>
          )}
        </>
      }
    />
  );
}
