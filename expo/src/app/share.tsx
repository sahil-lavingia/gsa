import { router } from 'expo-router';

import { Icon, Intro, Row, Screen, Sheet, Tile, type IconName } from '../components/ui';
import { useWallet } from '../store';

const next = <Icon name="next" size={18} sw={2.2} color="#A7AFBD" />;
const tile = (name: IconName) => (
  <Tile>
    <Icon name={name} size={22} color="#1B3A6B" />
  </Tile>
);

export default function Share() {
  const { claimed } = useWallet();
  return (
    <Screen title="Share" tabs>
      <Intro>Prove something in person, let someone act for you, or answer an agency that asks.</Intro>
      <Sheet style={{ marginTop: 16 }}>
        <Row first minHeight={72} left={tile('qr')} title="Show a code" sub="Veteran status, face to face." right={next} onPress={() => router.push('/veteran')} />
        <Row minHeight={72} left={tile('building')} title="Show your federal ID" sub="Prove you work for an agency." right={next} onPress={() => router.push('/employee')} />
        <Row minHeight={72} left={tile('person')} title="Let someone act for you" sub="A spouse, a child or a caregiver." right={next} onPress={() => router.push('/delegates')} />
        {claimed ? (
          <Row minHeight={72} left={tile('bank')} title="No open requests" sub="Agencies that ask will appear here." />
        ) : (
          <Row minHeight={72} left={tile('bank')} title="Answer a request" sub="Trump Accounts asks about Mia." right={next} onPress={() => router.push('/claim')} />
        )}
      </Sheet>
    </Screen>
  );
}
