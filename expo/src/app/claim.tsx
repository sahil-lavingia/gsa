import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';

import { Button, Icon, Screen, Sheet, Tile, Toggle } from '../components/ui';
import { claimAccount } from '../store';
import { C, type } from '../theme';

const ITEMS = [
  ['Your identity', 'From your wallet · Verified person'],
  ['Your authority for Mia', 'From your wallet · Family'],
  ['Mia’s Social Security number', 'From SSA'],
] as const;

export default function Claim() {
  const [on, setOn] = useState([true, true, true]);
  const all = on.every(Boolean);
  const approve = () => {
    claimAccount();
    router.back();
  };
  return (
    <Screen
      title="Claim Mia’s account"
      nav="close"
      lead={all ? 'Nothing to upload or retype. Each answer comes from the agency that holds the record.' : 'Treasury needs all three answers to hand over the account.'}
      actions={
        <>
          <Button primary label="Approve and claim" onPress={all ? approve : undefined} style={{ opacity: all ? 1 : 0.5 }} />
          <Button label="Decline" onPress={() => router.back()} />
        </>
      }>
      <Sheet style={{ marginTop: 16, paddingHorizontal: 18, paddingTop: 18, paddingBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingBottom: 16 }}>
          <Tile size={48}>
            <Icon name="bank" size={26} color="#1B3A6B" />
          </Tile>
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[type(20, 24, 700), { letterSpacing: -0.2 }]}>Trump Accounts</Text>
            <Text style={type(14, 19, 400, C.ink2)}>Treasury asks who you are and whether you can manage Mia’s account</Text>
          </View>
        </View>
        {ITEMS.map(([title, sub], i) => (
          <View key={title} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, borderTopWidth: 1, borderColor: C.hair }}>
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={type(16, 21, 600)}>{title}</Text>
              <Text style={type(13, 17, 400, C.ink2)}>{sub}</Text>
            </View>
            <Toggle label={`Share ${title.toLowerCase()}`} value={on[i]} onChange={(v) => setOn(on.map((x, j) => (j === i ? v : x)))} />
          </View>
        ))}
        <View style={{ flexDirection: 'row', gap: 12, borderTopWidth: 2, borderStyle: 'dashed', borderColor: '#C3C9D4', paddingVertical: 14, marginTop: 4 }}>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[type(10, 13, 700, C.ink2), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>Access</Text>
            <Text style={type(15, 19, 600)}>One time</Text>
          </View>
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[type(10, 13, 700, C.ink2), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>Logged as</Text>
            <Text style={type(15, 19, 600)}>REQ-20261211-02</Text>
          </View>
        </View>
      </Sheet>
    </Screen>
  );
}
