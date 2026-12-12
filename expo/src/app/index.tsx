import { router } from 'expo-router';
import { Text, View } from 'react-native';

import { Button, FullCard, PeekCard, Screen } from '../components/ui';
import { useWallet } from '../store';
import { C, onDenim, type } from '../theme';

export default function Wallet() {
  const { delegates } = useWallet();
  return (
    <Screen title="Wallet" tabs actions={<Button label="Add a credential or relationship" icon="plus" onPress={() => router.push('/delegates')} />}>
      <FullCard bg={C.cardWhite} ink stripe title="Verified person" label="Name" value="Jordan Rivera" labelColor={C.ink2} fields={[['Assurance', 'IAL2'], ['Issued by', 'GSA'], ['Valid thru', '12 / 2031']]} />
      <View style={{ height: 240, marginHorizontal: 20, marginTop: 22, overflow: 'hidden' }}>
        <PeekCard top={0} bg={C.navy} title="U.S. Passport" issuer="Department of State" titleColor="#EBD9A7" issuerColor="#B9C4DA" />
        <PeekCard top={48} bg={C.silver} title="Driver’s license" issuer="State DMV" titleColor={C.ink} issuerColor="#4A5568" />
        <PeekCard top={96} bg={C.cardRed} title="Family" issuer="2 children" titleColor="#FFFFFF" issuerColor="#F3D4D7" onPress={() => router.push('/family')} />
        <PeekCard top={144} bg={C.cardGreen} title="Veteran" issuer="Department of Veterans Affairs" titleColor="#FFFFFF" issuerColor="#D5E6DA" onPress={() => router.push('/veteran')} />
        <PeekCard top={192} bg={C.cardTeal} title="Federal employee" issuer="Internal Revenue Service" titleColor="#FFFFFF" issuerColor="#CFE3E6" onPress={() => router.push('/employee')} />
      </View>
      <Text style={[type(13, 18, 400, C.soft), onDenim, { textAlign: 'center', marginTop: 14 }]}>
        9 cards · 4 held for your children{delegates.length ? ` · ${delegates.length} acting for you` : ''}
      </Text>
    </Screen>
  );
}
