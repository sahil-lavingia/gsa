import { router } from 'expo-router';
import { useState } from 'react';

import { FullCard } from '../components/cards';
import { Toggle } from '../components/controls';
import { Button } from '../components/glass';
import { Screen } from '../components/screen';
import { Heading, Row, Sheet, Status } from '../components/ui';
import { usePersona } from '../store';
import { C } from '../theme';

/** A digital take on the PIV card: proof that you work for an agency, shown without handing a card over. */
export default function Employee() {
  const person = usePersona();
  const [agency, setAgency] = useState(true);
  const [photo, setPhoto] = useState(true);
  const [name, setName] = useState(false);
  const shown = ['Status', agency ? 'agency' : null, photo ? 'photo' : null, name ? 'name' : null].filter(Boolean).join(', ');
  return (
    <Screen
      title="Federal employee"
      card={<FullCard bg={C.cardTeal} title="Federal employee" label="Held by" value={person.name} labelColor="#CFE3E6" fields={[['Agency', 'IRS'], ['Verified by', 'Treasury'], ['Valid thru', '09 / 2029']]} />}
      nav="back"
      backSound="cardIn"
      lead="It proves you work there. It does not open doors or sign you in to agency systems."
      actions={<Button primary label="Show a code" onPress={() => router.push({ pathname: '/present', params: { what: 'Federal employee', shown } })} />}>
      <Heading mt={20}>They will see</Heading>
      <Sheet>
        <Row first minHeight={58} title="Federal employee" sub="Checked with your agency today" right={<Status>Yes</Status>} />
        <Row minHeight={58} title="Your agency" sub="Internal Revenue Service" right={<Toggle label="Show my agency" value={agency} onChange={setAgency} />} />
        <Row minHeight={58} title="Your photo" sub="So they can match your face" right={<Toggle label="Show my photo" value={photo} onChange={setPhoto} />} />
        <Row minHeight={58} title="Your name" sub="Off unless they need it" right={<Toggle label="Show my name" value={name} onChange={setName} />} />
      </Sheet>
    </Screen>
  );
}
