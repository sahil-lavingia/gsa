// A share request: an agency or app asks for named facts, you switch each one on or off, then approve.
// Approving runs the checks one by one, stamps the seal, and takes you back.
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';

import { feel, timeline } from '../feel';
import { C, type } from '../theme';
import { Stamp } from './cards';
import { StepMark, Toggle } from './controls';
import { Button } from './glass';
import { Screen } from './screen';
import { IconTile, Sheet, Txt, type IconName } from './ui';

type RequestProps = {
  title: string;
  icon: IconName;
  /** Who is asking, and for what. */
  who: string;
  ask: string;
  items: { title: string; sub: string }[];
  foot: [label: string, value: string][];
  lead: string;
  /** Shown when something is switched off, to say why Approve will not go. */
  leadMissing: string;
  approve: string;
  busyLabel: string;
  doneLead: string;
  /** Runs once the checks have passed, just before the screen closes. */
  onApproved: () => void;
};

const STEP = 400;

export function RequestScreen({ title, icon, who, ask, items, foot, lead, leadMissing, approve, busyLabel, doneLead, onApproved }: RequestProps) {
  const count = items.length;
  const [on, setOn] = useState(() => items.map(() => true));
  // -1 before approving; then the index of the item being checked; `count` once every check has passed.
  const [step, setStep] = useState(-1);
  const [nudge, setNudge] = useState(0);
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), []);

  const all = on.every(Boolean);
  const started = step >= 0;
  const done = step >= count;

  const run = () => {
    setStep(0);
    const last = 420 + (count - 1) * STEP;
    cancel.current = timeline([
      ...items.map((_, i): [number, () => void] => [
        420 + i * STEP,
        () => {
          setStep(i + 1);
          if (i + 1 < count) feel('tick', 'light');
        },
      ]),
      [last + 330, () => feel('success', 'success')],
      [
        last + 1350,
        () => {
          onApproved();
          if (router.canGoBack()) router.back();
          else router.replace('/');
        },
      ],
    ]);
  };

  return (
    <Screen
      title={title}
      nav="close"
      nudge={nudge}
      lead={done ? doneLead : started ? 'Each answer comes from the agency that holds the record.' : all ? lead : leadMissing}
      actions={
        <>
          <Button primary label={done ? 'Approved' : started ? busyLabel : approve} busy={started && !done} disabled={!started && !all} onDisabledPress={() => setNudge((n) => n + 1)} onPress={started ? undefined : run} sound={started ? null : 'send'} />
          <Button label="Decline" disabled={started} onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))} sound="back" />
        </>
      }>
      <Sheet mt={16} style={{ paddingHorizontal: 18, paddingTop: 18, paddingBottom: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingBottom: 16 }}>
          <View style={{ width: 48, height: 48 }}>{done ? <Stamp size={48} fill={C.green} check="#FFFFFF" /> : <IconTile name={icon} size={48} />}</View>
          <View style={{ flex: 1, gap: 2 }}>
            <Txt style={[type(20, 24, 700), { letterSpacing: -0.2 }]}>{who}</Txt>
            <Txt style={type(14, 19, 400, C.ink2)}>{ask}</Txt>
          </View>
        </View>
        {items.map((item, i) => (
          <View key={item.title} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 56, borderTopWidth: 1, borderColor: C.hair }}>
            <View style={{ flex: 1, gap: 1 }}>
              <Txt style={type(16, 21, 600)}>{item.title}</Txt>
              <Txt style={type(13, 17, 400, C.ink2)}>{item.sub}</Txt>
            </View>
            {started ? (
              <View style={{ width: 54, alignItems: 'flex-end' }}>
                <StepMark state={step > i ? 'done' : step === i ? 'busy' : 'idle'} />
              </View>
            ) : (
              <Toggle label={`Share ${item.title}`} value={on[i]} onChange={(v) => setOn(on.map((x, j) => (j === i ? v : x)))} />
            )}
          </View>
        ))}
        <View style={{ flexDirection: 'row', gap: 12, borderTopWidth: 2, borderStyle: 'dashed', borderColor: '#C3C9D4', paddingVertical: 14, marginTop: 4 }}>
          {foot.map(([label, value]) => (
            <View key={label} style={{ flex: 1, gap: 3 }}>
              <Txt style={[type(10, 13, 700, C.ink2), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>{label}</Txt>
              <Txt style={type(15, 19, 600)}>{value}</Txt>
            </View>
          ))}
        </View>
      </Sheet>
    </Screen>
  );
}
