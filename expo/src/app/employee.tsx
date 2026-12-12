import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';

import { FullCard } from '../components/cards';
import { Toggle } from '../components/controls';
import { Button } from '../components/glass';
import { Screen } from '../components/screen';
import { Heading, Row, Sheet, Status } from '../components/ui';
import { CARDS } from '../data';
import { usePersona } from '../store';

/** A digital take on the PIV card: proof that you work for an agency, shown without handing a card over. */
export default function Employee() {
  const person = usePersona();
  // Carried here out of the pocket, the card is set down from the hand. Tapped, it rises out of the pocket.
  const { carried } = useLocalSearchParams<{ carried?: string }>();
  const [agency, setAgency] = useState(true);
  const [photo, setPhoto] = useState(true);
  const [name, setName] = useState(false);
  const shown = ['Status', agency ? 'agency' : null, photo ? 'photo' : null, name ? 'name' : null].filter(Boolean).join(', ');
  return (
    <Screen
      title="Federal employee"
      card={<FullCard arrive={carried ? 'drop' : 'rise'} bg={CARDS.employee.bg} title={CARDS.employee.title} label={CARDS.employee.face.label} value={person.name} labelColor={CARDS.employee.face.labelColor} fields={CARDS.employee.face.fields} />}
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
