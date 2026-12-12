import { router } from 'expo-router';
import { useState } from 'react';

import { FullCard } from '../components/cards';
import { Toggle } from '../components/controls';
import { Button } from '../components/glass';
import { Screen } from '../components/screen';
import { Heading, Row, Sheet, Status } from '../components/ui';
import { usePersona, useWallet } from '../store';
import { C } from '../theme';

/**
 * The Common Access Card, the Defense Department's ID. A physical CAC is accepted as ID at TSA checkpoints,
 * and the DoD ID number on its back works as a Known Traveler Number. This screen carries both uses.
 */
export default function Cac() {
  const person = usePersona();
  const { ktnShared } = useWallet();
  const [number, setNumber] = useState(false);
  const shown = ['Name', 'photo', 'birth date', number ? 'DoD ID number' : null].filter(Boolean).join(', ');
  return (
    <Screen
      title="Common Access Card"
      card={<FullCard bg={C.cardKhaki} title="Common Access Card" label="Held by" value={person.name} labelColor="#EADFC8" fields={[['Branch', 'Army'], ['Verified by', 'DoD'], ['Valid thru', '08 / 2028']]} />}
      nav="back"
      backSound="cardIn"
      lead="TSA accepts a CAC as ID today. Whether it would accept this one is up to TSA."
      actions={
        <>
          <Button primary label="Show at a checkpoint" onPress={() => router.push({ pathname: '/present', params: { what: 'Common Access Card', shown } })} />
          {ktnShared ? <Button label="Traveler number shared" icon="check" disabled /> : <Button label="Share your traveler number" onPress={() => router.push('/ktn')} />}
        </>
      }>
      <Heading mt={20}>At a checkpoint they will see</Heading>
      <Sheet>
        <Row first minHeight={58} title="Your name and photo" sub="As on your ID" right={<Status>Shown</Status>} />
        <Row minHeight={58} title="Date of birth" sub="To match your boarding pass" right={<Status>Shown</Status>} />
        <Row minHeight={58} title="DoD ID number" sub="Off unless they ask" right={<Toggle label="Show my DoD ID number" value={number} onChange={setNumber} />} />
      </Sheet>
    </Screen>
  );
}
