import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

import { Button, Intro, Screen, Seal, Sheet } from '../components/ui';
import { C, type } from '../theme';

const N = 29;

/** A code-shaped placeholder. It is drawn from random squares and does not scan. */
function Placeholder({ seed, size = 216 }: { seed: number; size?: number }) {
  const cells = useMemo(() => {
    let s = seed;
    const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
    const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= N - 8 && y < 8) || (x < 8 && y >= N - 8);
    const out: [number, number][] = [];
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inFinder(x, y) && rnd() > 0.52) out.push([x, y]);
    return out;
  }, [seed]);
  const finder = (x: number, y: number) => (
    <>
      <Rect x={x} y={y} width={7} height={7} fill={C.ink} />
      <Rect x={x + 1} y={y + 1} width={5} height={5} fill="#FFFFFF" />
      <Rect x={x + 2} y={y + 2} width={3} height={3} fill={C.ink} />
    </>
  );
  return (
    <Svg width={size} height={size} viewBox={`0 0 ${N} ${N}`} accessibilityLabel="Sample code. It does not scan.">
      {cells.map(([x, y]) => (
        <Rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={C.ink} />
      ))}
      {finder(0, 0)}
      {finder(N - 7, 0)}
      {finder(0, N - 7)}
    </Svg>
  );
}

export default function Present() {
  const { what = 'Veteran status', photo, name, agency } = useLocalSearchParams<{ what?: string; photo?: string; name?: string; agency?: string }>();
  const [left, setLeft] = useState(58);
  const [seed, setSeed] = useState(20261211);
  useEffect(() => {
    const t = setInterval(() => {
      setLeft((v) => {
        if (v > 1) return v - 1;
        setSeed((s) => s + 7919);
        return 60;
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const shown = ['Status', agency === '1' ? 'agency' : null, photo !== '0' ? 'photo' : null, name === '1' ? 'name' : null].filter(Boolean).join(', ');
  return (
    <Screen title="Show this code" nav="back" lead="Each showing is logged in Activity." actions={<Button primary label="Done" onPress={() => router.back()} />}>
      <Intro>Any phone camera can scan it.</Intro>
      <Sheet style={{ marginTop: 16, alignItems: 'center', paddingVertical: 20 }}>
        <Placeholder seed={seed} />
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 14 }}>
          <Seal size={22} fill={C.green} />
          <Text style={type(17, 22, 600)}>{what}</Text>
        </View>
        <Text style={[type(13.5, 18, 400, C.ink2), { marginTop: 2 }]}>
          {shown} only · new code in 0:{String(left).padStart(2, '0')}
        </Text>
      </Sheet>
      <View style={{ marginHorizontal: 24, marginTop: 16, gap: 6 }}>
        <Text style={type(14, 19, 400, '#E4EBF8')}>With the Login.gov app, it opens in the app.</Text>
        <Text style={type(14, 19, 400, '#E4EBF8')}>Without it, it opens on login.gov.</Text>
      </View>
    </Screen>
  );
}
