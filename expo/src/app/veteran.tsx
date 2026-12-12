import { router } from 'expo-router';
import { useState } from 'react';

import { FullCard } from '../components/cards';
import { Toggle } from '../components/controls';
import { Button } from '../components/glass';
import { Screen } from '../components/screen';
import { Heading, Row, Sheet, Status } from '../components/ui';
import { usePersona } from '../store';
import { C } from '../theme';

export default function Veteran() {
  const person = usePersona();
  const [photo, setPhoto] = useState(true);
  const [name, setName] = useState(false);
  const shown = ['Status', photo ? 'photo' : null, name ? 'name' : null].filter(Boolean).join(', ');
  return (
    <Screen
      title="Veteran status"
      card={<FullCard bg={C.cardGreen} title="Veteran" label="Held by" value={person.name} labelColor="#D5E6DA" fields={[['Verified by', 'VA'], ['Checked', 'Dec 2026'], ['Shown as', 'Yes or no']]} />}
      nav="back"
      backSound="cardIn"
      lead="Prove it to anyone without handing over a card."
      actions={
        <>
          <Button primary label="Show a code" onPress={() => router.push({ pathname: '/present', params: { what: 'Veteran status', shown } })} />
          <Button label={`Let someone act for you at ${person.delegation.agency}`} onPress={() => router.push('/delegates')} />
        </>
      }>
      <Heading mt={20}>They will see</Heading>
      <Sheet>
        <Row first minHeight={58} title="Veteran status" sub="Verified by VA" right={<Status>Yes</Status>} />
        <Row minHeight={58} title="Your photo" sub="So they can match your face" right={<Toggle label="Show my photo" value={photo} onChange={setPhoto} />} />
        <Row minHeight={58} title="Your name" sub="Off unless they need it" right={<Toggle label="Show my name" value={name} onChange={setName} />} />
      </Sheet>
    </Screen>
  );
}
