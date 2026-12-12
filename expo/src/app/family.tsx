import { router } from 'expo-router';
import { Text } from 'react-native';

import { Button, Heading, Intro, MiniCard, Row, Screen, Sheet, Status } from '../components/ui';
import { useWallet } from '../store';
import { C, onDenim, type } from '../theme';

const age = (n: number) => <Text style={[type(13, 18, 400, C.soft), onDenim]}>Age {n}</Text>;

export default function Family() {
  const { claimed } = useWallet();
  return (
    <Screen title="Family" nav="back" lead="At 18, each child’s cards move to their own wallet." actions={<Button label="Add a child" icon="plus" />}>
      <Intro>One card for all your children. Each child’s own cards sit inside it.</Intro>
      <Heading right={age(9)}>Sam Rivera</Heading>
      <Sheet>
        <Row first left={<MiniCard icon="doc" bg={C.ssa} fg="#1B3A6B" />} title="Social Security card" sub="From SSA" right={<Status>Added</Status>} />
        <Row left={<MiniCard icon="bank" bg={C.gold} />} title="Trump Account" sub="Treasury · you manage it" right={<Status>Active</Status>} />
      </Sheet>
      <Heading right={age(1)}>Mia Rivera</Heading>
      <Sheet>
        <Row first left={<MiniCard icon="doc" bg={C.ssa} fg="#1B3A6B" />} title="Social Security card" sub="From SSA" right={<Status>Added</Status>} />
        {claimed ? (
          <Row left={<MiniCard icon="bank" bg={C.gold} />} title="Trump Account" sub="Treasury · you manage it" right={<Status>Active</Status>} />
        ) : (
          <Row left={<MiniCard icon="bank" bg={C.gold} />} title="Trump Account" sub="Treasury · $1,000 seed" right={<Status color={C.blue}>Claim</Status>} onPress={() => router.push('/claim')} />
        )}
      </Sheet>
    </Screen>
  );
}
