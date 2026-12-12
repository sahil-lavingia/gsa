import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { Button, Heading, Icon, Radio, Row, Screen, Sheet, Tile, Toggle } from '../components/ui';
import { addDelegate } from '../store';
import { C, type } from '../theme';

const PEOPLE = [
  { name: 'Alex Rivera', relation: 'Spouse', sub: 'Spouse · on your tax return' },
  { name: 'Morgan Lee', relation: 'Caregiver', sub: 'Caregiver · verified person' },
];
const CAN = ['Appointments and messages', 'Prescription refills', 'Claims and benefits', 'Health records'];
const TERMS = [
  { label: '90 days', until: 'until Mar 11, 2027' },
  { label: '1 year', until: 'until Dec 11, 2027' },
  { label: 'No end', until: 'until you end it' },
];

export default function DelegateNew() {
  const [who, setWho] = useState(0);
  const [can, setCan] = useState([true, true, false, false]);
  const [term, setTerm] = useState(1);
  const first = PEOPLE[who].name.split(' ')[0];
  const chosen = CAN.filter((_, i) => can[i]);
  const send = () => {
    if (!chosen.length) return;
    addDelegate({ name: PEOPLE[who].name, relation: PEOPLE[who].relation, agency: 'VA', can: chosen, until: TERMS[term].until });
    router.replace({ pathname: '/delegate-done', params: { name: PEOPLE[who].name, until: TERMS[term].until } });
  };
  return (
    <Screen
      title="Let someone act"
      nav="close"
      lead={chosen.length ? `${first} signs in as ${first}. VA sees who acted, and for whom.` : 'Choose at least one thing they can do.'}
      actions={<Button primary label={`Ask ${first} to accept`} onPress={send} style={{ opacity: chosen.length ? 1 : 0.5 }} />}>
      <Heading>Who</Heading>
      <Sheet>
        {PEOPLE.map((p, i) => (
          <Row
            key={p.name}
            first={i === 0}
            minHeight={60}
            left={
              <Tile>
                <Icon name={i === 0 ? 'spouse' : 'heart'} size={22} color="#1B3A6B" />
              </Tile>
            }
            title={p.name}
            sub={p.sub}
            right={<Radio on={who === i} />}
            onPress={() => setWho(i)}
          />
        ))}
      </Sheet>
      <Heading>At VA, they can</Heading>
      <Sheet style={{ paddingHorizontal: 16 }}>
        {CAN.map((c, i) => (
          <View key={c} style={{ flexDirection: 'row', alignItems: 'center', minHeight: 52, borderTopWidth: i ? 1 : 0, borderColor: C.hair }}>
            <Text style={[type(16, 21, 500), { flex: 1 }]}>{c}</Text>
            <Toggle label={c} value={can[i]} onChange={(v) => setCan(can.map((x, j) => (j === i ? v : x)))} />
          </View>
        ))}
      </Sheet>
      <Heading>For how long</Heading>
      <Sheet style={{ flexDirection: 'row', padding: 4, gap: 4 }}>
        {TERMS.map((t, i) => (
          <Pressable key={t.label} accessibilityRole="radio" accessibilityState={{ selected: term === i }} onPress={() => setTerm(i)} style={{ flex: 1, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center', backgroundColor: term === i ? C.blue : 'transparent' }}>
            <Text style={type(15, 20, 600, term === i ? '#FFFFFF' : C.ink)}>{t.label}</Text>
          </Pressable>
        ))}
      </Sheet>
    </Screen>
  );
}
