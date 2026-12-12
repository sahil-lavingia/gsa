import { router, useLocalSearchParams } from 'expo-router';

import { Button, FullCard, Heading, Row, Screen, Sheet } from '../components/ui';
import { C } from '../theme';

export default function DelegateDone() {
  const { name = 'Alex Rivera', until = 'until Dec 11, 2027' } = useLocalSearchParams<{ name?: string; until?: string }>();
  const first = name.split(' ')[0];
  const ends = until.replace('until ', '').replace('you end it', 'You end it').replace(/, 2027$/, ' 2027');
  return (
    <Screen title={`Sent to ${first}`} nav="close" lead="This is logged in Activity. You can end it any time." actions={<Button primary label="Done" onPress={() => (router.canGoBack() ? router.back() : router.replace('/delegates'))} />}>
      <FullCard bg={C.cardPlum} title="Delegate" label="Acts for" value="Jordan Rivera" labelColor="#DCD3EC" fields={[['Held by', name], ['At', 'VA'], ['Ends', ends]]} />
      <Heading mt={20}>What happens next</Heading>
      <Sheet>
        <Row first minHeight={60} title={`${first} accepts`} sub="The card appears in their own wallet." />
        <Row minHeight={60} title={`${first} signs in as ${first}`} sub="VA sees who acted, and that it was for you." />
        <Row minHeight={60} title="You stay in control" sub="Every action is logged. End access with one tap." />
      </Sheet>
    </Screen>
  );
}
