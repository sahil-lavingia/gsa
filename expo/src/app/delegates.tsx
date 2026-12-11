import { router } from 'expo-router';
import { Pressable } from 'react-native';

import { Button, Heading, Icon, Intro, Row, Screen, Sheet, Status, Tile } from '../components/ui';
import { endAccess, useWallet } from '../store';
import { C } from '../theme';

const person = (
  <Tile>
    <Icon name="person" size={22} color="#1B3A6B" />
  </Tile>
);

export default function Delegates() {
  const { delegates } = useWallet();
  return (
    <Screen title="Delegates" nav="back" lead="Nobody shares a password. Each person signs in as themselves." actions={<Button primary label="Let someone act for you" onPress={() => router.push('/delegate-new')} />}>
      <Intro>Who acts for you, and who you act for.</Intro>
      <Heading>Acting for you</Heading>
      <Sheet>
        {delegates.length === 0 ? <Row first left={person} title="No one yet" sub="Add a spouse, a child or a caregiver." /> : null}
        {delegates.map((d, i) => (
          <Row
            key={d.id}
            first={i === 0}
            left={person}
            title={d.name}
            sub={`${d.agency} · ${d.until}`}
            right={
              <Pressable accessibilityRole="button" accessibilityLabel={`End access for ${d.name}`} onPress={() => endAccess(d.id)} hitSlop={12}>
                <Status color={C.red}>End</Status>
              </Pressable>
            }
          />
        ))}
      </Sheet>
      <Heading>You act for</Heading>
      <Sheet>
        <Row first left={person} title="Sam and Mia Rivera" sub="Your children · through Family" right={<Icon name="next" size={18} sw={2.2} color="#A7AFBD" />} onPress={() => router.push('/family')} />
        <Row left={person} title="Elena Rivera" sub="Your mother · Medicare.gov" right={<Status>Active</Status>} />
      </Sheet>
    </Screen>
  );
}
