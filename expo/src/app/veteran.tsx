import { router } from 'expo-router';
import { useState } from 'react';

import { Button, FullCard, Heading, Row, Screen, Sheet, Status, Toggle } from '../components/ui';
import { C } from '../theme';

export default function Veteran() {
  const [photo, setPhoto] = useState(true);
  const [name, setName] = useState(false);
  return (
    <Screen
      title="Veteran status"
      nav="back"
      lead="Prove it to anyone without handing over a card."
      actions={
        <>
          <Button primary label="Show a code" onPress={() => router.push({ pathname: '/present', params: { what: 'Veteran status', photo: photo ? '1' : '0', name: name ? '1' : '0' } })} />
          <Button label="Let someone act for you at VA" onPress={() => router.push('/delegates')} />
        </>
      }>
      <FullCard bg={C.cardGreen} title="Veteran" label="Held by" value="Jordan Rivera" labelColor="#D5E6DA" fields={[['Verified by', 'VA'], ['Checked', 'Dec 2026'], ['Shown as', 'Yes or no']]} />
      <Heading mt={20}>They will see</Heading>
      <Sheet>
        <Row first minHeight={58} title="Veteran status" sub="Verified by VA" right={<Status>Yes</Status>} />
        <Row minHeight={58} title="Your photo" sub="So they can match your face" right={<Toggle label="Show my photo" value={photo} onChange={setPhoto} />} />
        <Row minHeight={58} title="Your name" sub="Off unless they need it" right={<Toggle label="Show my name" value={name} onChange={setName} />} />
      </Sheet>
    </Screen>
  );
}
