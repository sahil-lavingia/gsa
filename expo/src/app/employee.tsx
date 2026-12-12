import { router } from 'expo-router';
import { useState } from 'react';

import { Button, FullCard, Heading, Row, Screen, Sheet, Status, Toggle } from '../components/ui';
import { C } from '../theme';

/** A digital take on the PIV or CAC card: proof that you work for an agency, shown without handing a card over. */
export default function Employee() {
  const [agency, setAgency] = useState(true);
  const [photo, setPhoto] = useState(true);
  const [name, setName] = useState(false);
  const show = () =>
    router.push({ pathname: '/present', params: { what: 'Federal employee', agency: agency ? '1' : '0', photo: photo ? '1' : '0', name: name ? '1' : '0' } });
  return (
    <Screen title="Federal employee" nav="back" lead="It proves you work there. It does not open doors or sign you in to agency systems." actions={<Button primary label="Show a code" onPress={show} />}>
      <FullCard bg={C.cardTeal} title="Federal employee" label="Held by" value="Jordan Rivera" labelColor="#CFE3E6" fields={[['Agency', 'IRS'], ['Verified by', 'Treasury'], ['Valid thru', '09 / 2029']]} />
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
