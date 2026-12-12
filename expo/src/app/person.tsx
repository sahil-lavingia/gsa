import { FullCard } from '../components/cards';
import { Button } from '../components/glass';
import { Screen } from '../components/screen';
import { Heading, Row, Sheet, Status } from '../components/ui';
import { showToast, usePersona } from '../store';
import { C } from '../theme';

/**
 * What stands behind the Verified person card. An ID goes out of date when someone moves or changes their name.
 * Here the name and address printed on the ID sit beside the ones that are true today, each with its source,
 * so a check can ask for the one it needs and nobody has to type an old address to pass.
 */
export default function Person() {
  const person = usePersona();
  const { oldName, idAddress, currentAddress } = person.identity;
  return (
    <Screen
      title="Verified person"
      nav="back"
      lead="No more typing an old address to pass a check."
      actions={<Button label="Change your current address" onPress={() => showToast('Typing an address is not part of this prototype yet')} />}
      card={<FullCard arrive="rise" bg={C.cardWhite} ink stripe title="Verified person" label="Name" value={person.name} labelColor={C.ink2} fields={[['Assurance', 'IAL2'], ['Issued by', 'GSA'], ['Valid thru', '12 / 2031']]} />}>
      <Heading mt={16}>Name</Heading>
      <Sheet>
        <Row first minHeight={58} title={person.name} sub="Legal name · matches Social Security" right={<Status>Current</Status>} />
        {oldName ? <Row minHeight={58} title={oldName.name} sub={oldName.where} right={<Status color={C.ink2}>On ID</Status>} /> : null}
      </Sheet>
      <Heading mt={14}>Address</Heading>
      <Sheet>
        <Row first minHeight={58} title={currentAddress} sub="You added it · confirmed by mail" right={<Status>Current</Status>} />
        <Row minHeight={58} title={idAddress} sub="On your driver’s license" right={<Status color={C.ink2}>On ID</Status>} />
      </Sheet>
    </Screen>
  );
}
