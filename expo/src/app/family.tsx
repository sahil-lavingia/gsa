import { router } from 'expo-router';
import { useRef } from 'react';
import { View } from 'react-native';

import { Button } from '../components/glass';
import { Flash, PopIn } from '../components/motion';
import { Screen } from '../components/screen';
import { Heading, Intro, MiniCard, Row, Sheet, Status, Txt } from '../components/ui';
import { showToast, useWallet } from '../store';
import { C, onDenim, type } from '../theme';

const age = (n: number) => <Txt style={[type(13, 18, 400, C.soft), onDenim]}>Age {n}</Txt>;

export default function Family() {
  const { claimed } = useWallet();
  // True only if the account was claimed while this screen was open, so the change can announce itself.
  const before = useRef(claimed);
  const justClaimed = claimed && !before.current;
  return (
    <Screen
      title="Family"
      nav="back"
      backSound="cardIn"
      lead="At 18, each child’s cards move to their own wallet."
      actions={<Button label="Add a child" icon="plus" onPress={() => showToast('Adding a child is not part of this prototype yet')} />}>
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
          <View>
            <Flash on={justClaimed} color="rgba(26,127,71,0.16)" />
            <Row
              left={<MiniCard icon="bank" bg={C.gold} />}
              title="Trump Account"
              sub="Treasury · you manage it"
              right={
                justClaimed ? (
                  <PopIn delay={380}>
                    <Status>Active</Status>
                  </PopIn>
                ) : (
                  <Status>Active</Status>
                )
              }
            />
          </View>
        ) : (
          <Row left={<MiniCard icon="bank" bg={C.gold} />} title="Trump Account" sub="Treasury · $1,000 seed" right={<Status color={C.blue}>Claim</Status>} onPress={() => router.push('/claim')} />
        )}
      </Sheet>
    </Screen>
  );
}
