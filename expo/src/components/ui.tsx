import { LinearGradient } from 'expo-linear-gradient';
import { GlassView, isLiquidGlassAvailable } from 'expo-glass-effect';
import { router, usePathname } from 'expo-router';
import type { ReactNode } from 'react';
import { ImageBackground, Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path, SvgXml } from 'react-native-svg';

import { C, CARD_STACK, onDenim, type } from '../theme';

const DENIM = require('../../assets/tex/denim.jpg');
const STEEL = require('../../assets/tex/steel.jpg');

// ---------------------------------------------------------------- icons
const ICONS = {
  wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10.5h18M7 15h4"/>',
  share: '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M8 12h8"/>',
  activity: '<path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2zM9.5 8.5h5M9.5 12.5h5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  close: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  next: '<path d="M9 5l7 7-7 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  spouse: '<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c0-3.3 2.7-6 6-6 1.6 0 3 .6 4 1.6 1-1 2.4-1.6 4-1.6 3.3 0 6 2.7 6 6"/>',
  heart: '<path d="M12 20s-7-4.4-7-9.7A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.3c0 5.3-7 9.7-7 9.7z"/>',
  doc: '<path d="M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M8.5 7.5h7M8.5 12h2M13.5 12h2M8.5 16h2M13.5 16h2"/>',
  health: '<path d="M12 3l7 3v5.5c0 4.3-2.9 7.6-7 9.5-4.1-1.9-7-5.2-7-9.5V6zM12 8.5v6M9 11.5h6"/>',
  bank: '<path d="M4 9.5l8-5 8 5M5.5 10v7M10 10v7M14 10v7M18.5 10v7M4 19.5h16"/>',
  building: '<path d="M4 20h16M6 20V9l6-4 6 4v11M10 20v-6h4v6"/>',
  person: '<circle cx="12" cy="8.5" r="4"/><path d="M4 21c0-4.4 3.6-7.5 8-7.5s8 3.1 8 7.5"/>',
  qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',
} as const;
export type IconName = keyof typeof ICONS;

export function Icon({ name, size = 24, color = C.ink, sw = 1.9 }: { name: IconName; size?: number; color?: string; sw?: number }) {
  const xml = `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
  return <SvgXml xml={xml} width={size} height={size} />;
}

const ROSETTE =
  'M' +
  Array.from({ length: 24 }, (_, i) => {
    const r = i % 2 === 0 ? 10.8 : 9.5;
    const a = ((i * 15 - 90) * Math.PI) / 180;
    return `${(12 + r * Math.cos(a)).toFixed(2)} ${(12 + r * Math.sin(a)).toFixed(2)}`;
  }).join('L') +
  'Z';

/** The printed seal that marks a verified credential. */
export function Seal({ size = 50, fill = C.blue, check = '#FFFFFF' }: { size?: number; fill?: string; check?: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" accessibilityLabel="Verified">
      <Path d={ROSETTE} fill={fill} stroke={fill} strokeWidth={1.1} strokeLinejoin="round" />
      <Path d="M7.7 12.4l3 3 5.7-6.2" fill="none" stroke={check} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

// ---------------------------------------------------------------- glass
const LIQUID = Platform.OS === 'ios' && isLiquidGlassAvailable();

/** A clear glass surface. Uses real Liquid Glass where the system has it, and a drawn version elsewhere. */
export function Glass({ radius, tint, style, children }: { radius: number; tint?: boolean; style?: StyleProp<ViewStyle>; children?: ReactNode }) {
  if (LIQUID) {
    return (
      <GlassView glassEffectStyle="clear" colorScheme="dark" isInteractive tintColor={tint ? 'rgba(20,104,196,0.92)' : undefined} style={[{ borderRadius: radius, overflow: 'hidden' }, style]}>
        {children}
      </GlassView>
    );
  }
  const colors = tint ? (['rgba(31,116,209,0.96)', 'rgba(10,88,170,0.96)'] as const) : (['rgba(188,208,250,0.30)', 'rgba(150,174,226,0.15)'] as const);
  return (
    <View style={[{ borderRadius: radius }, styles.glassShadow, style]}>
      <LinearGradient colors={colors} style={[StyleSheet.absoluteFill, { borderRadius: radius, borderWidth: 1, borderColor: 'rgba(255,255,255,0.30)' }]} />
      {children}
    </View>
  );
}

export function Button({ label, onPress, primary, icon, style }: { label: string; onPress?: () => void; primary?: boolean; icon?: IconName; style?: StyleProp<ViewStyle> }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [{ opacity: pressed ? 0.82 : 1 }, style]}>
      <Glass radius={primary ? 27 : 25} tint={primary} style={{ height: primary ? 54 : 50, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8 }}>
        {icon ? <Icon name={icon} size={18} sw={2.4} color="#FFFFFF" /> : null}
        <Text style={[type(primary ? 17 : 16, 22, 600, '#FFFFFF'), onDenim]}>{label}</Text>
      </Glass>
    </Pressable>
  );
}

function NavButton({ kind }: { kind: 'back' | 'close' }) {
  const go = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={kind === 'back' ? 'Back' : 'Close'} onPress={go} hitSlop={6}>
      <Glass radius={22} style={{ width: 44, height: 44, alignItems: 'center', justifyContent: 'center' }}>
        <Icon name={kind} size={20} sw={2.3} color="#FFFFFF" />
      </Glass>
    </Pressable>
  );
}

// ---------------------------------------------------------------- screen frame
function Stitch() {
  return (
    <Svg width="100%" height={20} accessibilityElementsHidden>
      <Path d="M0 10.9H2000" stroke="rgba(3,10,30,0.40)" strokeWidth={2} strokeDasharray="6 4.5" strokeLinecap="round" />
      <Path d="M0 10H2000" stroke="#D1AC6A" strokeOpacity={0.7} strokeWidth={1.7} strokeDasharray="6 4.5" strokeLinecap="round" />
    </Svg>
  );
}

function CardTops() {
  return (
    <View style={{ height: CARD_STACK.length * 6 + 8, marginHorizontal: 20 }} accessibilityElementsHidden>
      {CARD_STACK.map((c, i) => (
        <View key={c} style={{ position: 'absolute', left: 0, right: 0, top: i * 6, height: 40, backgroundColor: c, borderTopLeftRadius: 14, borderTopRightRadius: 14, borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.3)' }} />
      ))}
    </View>
  );
}

const TABS = [
  { name: 'Wallet', href: '/', icon: 'wallet' },
  { name: 'Share', href: '/share', icon: 'share' },
  { name: 'Activity', href: '/activity', icon: 'activity' },
] as const;

function TabBar() {
  const path = usePathname();
  return (
    <Glass radius={31} style={{ height: 62, flexDirection: 'row', padding: 4, gap: 2 }}>
      {TABS.map((t) => {
        const on = path === t.href;
        return (
          <Pressable key={t.name} accessibilityRole="tab" accessibilityState={{ selected: on }} onPress={() => router.replace(t.href)} style={[{ flex: 1, borderRadius: 27, alignItems: 'center', justifyContent: 'center', gap: 2 }, on && { backgroundColor: 'rgba(255,255,255,0.14)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.22)' }]}>
            <Icon name={t.icon} color={on ? '#FFFFFF' : 'rgba(255,255,255,0.9)'} />
            <Text style={[type(11, 14, on ? 600 : 500, on ? '#FFFFFF' : 'rgba(255,255,255,0.9)'), onDenim]}>{t.name}</Text>
          </Pressable>
        );
      })}
    </Glass>
  );
}

type ScreenProps = {
  title: string;
  /** Left control in the top bar. Root tabs have none. */
  nav?: 'back' | 'close';
  /** Shows the steel base and the tab bar. */
  tabs?: boolean;
  /** Small line above the pocket buttons. */
  lead?: string;
  /** Buttons that sit inside the denim pocket. */
  actions?: ReactNode;
  children: ReactNode;
};

/** The denim wallet interior every screen sits in: content above, the stitched pocket below. */
export function Screen({ title, nav, tabs, lead, actions, children }: ScreenProps) {
  const insets = useSafeAreaInsets();
  const top = Math.max(insets.top, 10);
  const bottom = Math.max(insets.bottom, 14);
  return (
    <View style={styles.stage}>
      <ImageBackground source={DENIM} resizeMode="repeat" style={styles.phone}>
        <LinearGradient colors={['rgba(5,12,34,0.42)', 'rgba(5,12,34,0.54)']} style={StyleSheet.absoluteFill} />
        <View style={{ paddingTop: top, alignItems: 'center' }}>
          <View style={styles.pill}>
            <Text style={type(11.5, 16, 600, '#FFFFFF')}>Concept, sample data</Text>
          </View>
        </View>
        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingBottom: 18 }} showsVerticalScrollIndicator={false}>
          <View style={{ height: 52, paddingHorizontal: 20, justifyContent: 'center' }}>{nav ? <NavButton kind={nav} /> : null}</View>
          <Text accessibilityRole="header" style={[type(34, 40, 800, '#FFFFFF'), onDenim, { letterSpacing: -0.8, marginHorizontal: 20 }]}>
            {title}
          </Text>
          {children}
        </ScrollView>
        {lead ? <Text style={[type(13, 18, 400, C.soft), onDenim, { textAlign: 'center', marginHorizontal: 36, marginBottom: 12 }]}>{lead}</Text> : null}
        <CardTops />
        <ImageBackground source={DENIM} resizeMode="repeat" style={[styles.pocket, { marginTop: -10, paddingBottom: tabs ? 12 : bottom + 6 }]}>
          <LinearGradient colors={['rgba(120,160,240,0.16)', 'rgba(5,12,34,0.20)']} style={StyleSheet.absoluteFill} />
          <Stitch />
          {actions ? <View style={{ paddingHorizontal: 20, paddingTop: 8, gap: 10 }}>{actions}</View> : null}
        </ImageBackground>
        {tabs ? (
          <ImageBackground source={STEEL} resizeMode="repeat" style={[styles.steel, { paddingBottom: bottom }]}>
            <LinearGradient colors={['rgba(255,255,255,0.10)', 'rgba(3,10,30,0.20)']} style={StyleSheet.absoluteFill} />
            <TabBar />
          </ImageBackground>
        ) : null}
      </ImageBackground>
    </View>
  );
}

// ---------------------------------------------------------------- content pieces
export function Intro({ children }: { children: ReactNode }) {
  return <Text style={[type(15.5, 21, 400, '#E4EBF8'), onDenim, { marginHorizontal: 24, marginTop: 8 }]}>{children}</Text>;
}

export function Heading({ children, right, mt = 18 }: { children: string; right?: ReactNode; mt?: number }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 24, marginTop: mt, marginBottom: 7 }}>
      <Text accessibilityRole="header" style={[type(12, 16, 600, C.soft), onDenim, { letterSpacing: 1.1, textTransform: 'uppercase' }]}>
        {children}
      </Text>
      {right}
    </View>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return <Text style={[type(13.5, 19, 400, C.soft), onDenim, { marginHorizontal: 24, marginTop: 12 }]}>{children}</Text>;
}

/** White sheet that holds records and choices. */
export function Sheet({ children, style }: { children: ReactNode; style?: StyleProp<ViewStyle> }) {
  return <View style={[styles.sheet, style]}>{children}</View>;
}

export function Tile({ children, size = 40 }: { children: ReactNode; size?: number }) {
  return <View style={{ width: size, height: size, borderRadius: size / 4, backgroundColor: '#E8EDF5', borderWidth: 1, borderColor: 'rgba(20,33,61,0.07)', alignItems: 'center', justifyContent: 'center' }}>{children}</View>;
}

/** A small card shape, used to show a card that lives inside another. */
export function MiniCard({ icon, bg, fg = '#FFFFFF' }: { icon: IconName; bg: string; fg?: string }) {
  return (
    <View style={{ width: 46, height: 31, borderRadius: 6, backgroundColor: bg, alignItems: 'center', justifyContent: 'center', borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.35)' }}>
      <Icon name={icon} size={19} color={fg} />
    </View>
  );
}

type RowProps = { left?: ReactNode; title: string; sub?: string; right?: ReactNode; first?: boolean; onPress?: () => void; minHeight?: number };

export function Row({ left, title, sub, right, first, onPress, minHeight = 64 }: RowProps) {
  const body = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14, paddingLeft: 16 }}>
      {left}
      <View style={{ flex: 1, minHeight, paddingVertical: 10, paddingRight: 16, borderTopWidth: first ? 0 : 1, borderColor: C.hair, flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <View style={{ flex: 1, gap: 1 }}>
          <Text style={type(16, 21, 600)}>{title}</Text>
          {sub ? <Text style={type(13.5, 18, 400, C.ink2)}>{sub}</Text> : null}
        </View>
        {right}
      </View>
    </View>
  );
  if (!onPress) return body;
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1 })}>
      {body}
    </Pressable>
  );
}

export function Status({ children, color = C.green }: { children: string; color?: string }) {
  return <Text style={type(13.5, 18, 600, color)}>{children}</Text>;
}

export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable accessibilityRole="switch" accessibilityLabel={label} accessibilityState={{ checked: value }} onPress={() => onChange(!value)} hitSlop={8} style={{ width: 54, height: 30, borderRadius: 15, backgroundColor: value ? C.blue : '#C9CED8', padding: 2, alignItems: value ? 'flex-end' : 'flex-start' }}>
      <View style={{ width: 32, height: 26, borderRadius: 13, backgroundColor: '#FFFFFF' }} />
    </Pressable>
  );
}

export function Radio({ on }: { on: boolean }) {
  return on ? (
    <View style={{ width: 24, height: 24, borderRadius: 12, backgroundColor: C.blue, alignItems: 'center', justifyContent: 'center' }}>
      <Icon name="check" size={15} sw={3} color="#FFFFFF" />
    </View>
  ) : (
    <View style={{ width: 24, height: 24, borderRadius: 12, borderWidth: 1.5, borderColor: '#C3C9D4' }} />
  );
}

// ---------------------------------------------------------------- cards
function Field({ label, value, labelColor, valueColor }: { label: string; value: string; labelColor: string; valueColor: string }) {
  return (
    <View style={{ flex: 1, gap: 3 }}>
      <Text style={[type(10, 13, 700, labelColor), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>{label}</Text>
      <Text style={type(15, 19, 600, valueColor)}>{value}</Text>
    </View>
  );
}

type CardProps = {
  bg: string;
  ink?: boolean;
  title: string;
  label: string;
  value: string;
  fields: [string, string][];
  labelColor: string;
  stripe?: boolean;
};

/** A credential shown at full size. */
export function FullCard({ bg, ink, title, label, value, fields, labelColor, stripe }: CardProps) {
  const text = ink ? C.ink : '#FFFFFF';
  return (
    <View style={[styles.card, { backgroundColor: bg, height: 220, marginHorizontal: 20, marginTop: 14 }]}>
      <LinearGradient colors={ink ? ['rgba(255,255,255,0)', 'rgba(22,46,81,0.05)'] : ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0)']} start={{ x: 0, y: 0 }} end={{ x: 0.9, y: 0.9 }} style={[StyleSheet.absoluteFill, { borderRadius: 16 }]} />
      <View style={{ flex: 1, paddingHorizontal: 18, paddingTop: 15, paddingBottom: stripe ? 22 : 16 }}>
        <Text style={type(15, 20, 600, text)}>{title}</Text>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 26 }}>
          <View style={{ gap: 3, flex: 1 }}>
            <Text style={[type(10, 13, 700, labelColor), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>{label}</Text>
            <Text style={[type(27, 32, 700, ink ? '#162E51' : '#FFFFFF'), { letterSpacing: -0.5 }]}>{value}</Text>
          </View>
          <Seal fill={ink ? C.blue : '#FFFFFF'} check={ink ? '#FFFFFF' : bg} />
        </View>
        <View style={{ marginTop: 'auto', flexDirection: 'row', gap: 10 }}>
          {fields.map(([l, v]) => (
            <Field key={l} label={l} value={v} labelColor={labelColor} valueColor={text} />
          ))}
        </View>
      </View>
      {stripe ? (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 9, borderBottomLeftRadius: 16, borderBottomRightRadius: 16, overflow: 'hidden' }}>
          <View style={{ height: 2, backgroundColor: '#D83933' }} />
          <View style={{ height: 2, backgroundColor: '#FDFDFB' }} />
          <View style={{ height: 5, backgroundColor: '#162E51' }} />
        </View>
      ) : null}
    </View>
  );
}

/** The top edge of a card tucked behind others in the wallet. */
export function PeekCard({ top, bg, title, issuer, titleColor, issuerColor, onPress }: { top: number; bg: string; title: string; issuer: string; titleColor: string; issuerColor: string; onPress?: () => void }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} disabled={!onPress} onPress={onPress} style={[styles.card, { position: 'absolute', left: 0, right: 0, top, height: 220, backgroundColor: bg }]}>
      <LinearGradient colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0)']} start={{ x: 0, y: 0 }} end={{ x: 0.9, y: 0.9 }} style={[StyleSheet.absoluteFill, { borderRadius: 16 }]} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingVertical: 13, paddingHorizontal: 18 }}>
        <Text style={type(15, 20, 600, titleColor)}>{title}</Text>
        <Text style={type(12, 20, 500, issuerColor)}>{issuer}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  stage: { flex: 1, backgroundColor: '#060B1A', alignItems: 'center' },
  phone: { flex: 1, width: '100%', maxWidth: 430, backgroundColor: C.denim, overflow: 'hidden' },
  pill: { height: 26, paddingHorizontal: 13, borderRadius: 13, backgroundColor: 'rgba(6,11,26,0.78)', justifyContent: 'center' },
  pocket: { backgroundColor: C.pocket, borderTopWidth: 1, borderColor: 'rgba(190,212,255,0.26)' },
  steel: { backgroundColor: '#424C63', paddingTop: 16, paddingHorizontal: 20, borderTopWidth: 1, borderColor: 'rgba(214,226,250,0.30)' },
  sheet: { backgroundColor: '#FFFFFF', borderRadius: 18, marginHorizontal: 20, shadowColor: '#030A1E', shadowOpacity: 0.4, shadowRadius: 13, shadowOffset: { width: 0, height: 10 }, elevation: 6 },
  card: { borderRadius: 16, borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.3)', shadowColor: '#030A1E', shadowOpacity: 0.42, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 5 },
  glassShadow: { shadowColor: '#030A1E', shadowOpacity: 0.3, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 4 },
});
