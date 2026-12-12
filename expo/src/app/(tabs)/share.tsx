import { router } from 'expo-router';

import { Screen } from '../../components/screen';
import { chevron, IconTile, Intro, Row, Sheet } from '../../components/ui';
import { usePersona, useWallet } from '../../store';

export default function Share() {
  const person = usePersona();
  const { claimed, ktnShared } = useWallet();
  const jordan = person.id === 'jordan';
  const open = jordan ? !claimed : !ktnShared;
  return (
    <Screen title="Share" tabs>
      <Intro>Prove something in person, let someone act for you, or answer an agency that asks.</Intro>
      <Sheet mt={16}>
        {jordan ? (
          <>
            <Row first minHeight={72} left={<IconTile name="qr" />} title="Show a code" sub="Veteran status, face to face." right={chevron} onPress={() => router.push('/veteran')} />
            <Row minHeight={72} left={<IconTile name="building" />} title="Show your federal ID" sub="Prove you work for an agency." right={chevron} onPress={() => router.push('/employee')} />
          </>
        ) : (
          <Row first minHeight={72} left={<IconTile name="id" />} title="Show your CAC" sub="At a checkpoint, or anywhere else." right={chevron} onPress={() => router.push('/cac')} />
        )}
        <Row minHeight={72} left={<IconTile name="person" />} title="Let someone act for you" sub="A spouse, a child or a caregiver." right={chevron} onPress={() => router.push('/delegates')} />
        {open ? (
          <Row
            minHeight={72}
            left={<IconTile name={jordan ? 'bank' : 'plane'} />}
            title="Answer a request"
            sub={jordan ? 'Trump Accounts asks about Mia.' : 'An airline asks for your traveler number.'}
            right={chevron}
            onPress={() => router.push(jordan ? '/claim' : '/ktn')}
          />
        ) : (
          <Row minHeight={72} left={<IconTile name={jordan ? 'bank' : 'plane'} />} title="No open requests" sub="Agencies and apps that ask will appear here." />
        )}
      </Sheet>
    </Screen>
  );
}
