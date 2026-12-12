// Credential cards: the full card that arrives and catches the light, the seal that stamps down,
// and the stack of cards that rise out of the pocket on the wallet.
import { LinearGradient } from 'expo-linear-gradient';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle, useSharedValue, withDelay, withSpring, withTiming, type SharedValue } from 'react-native-reanimated';

import { CARDS, type CardId } from '../data';
import { feel, SPRING, timeline } from '../feel';
import { useShort } from '../frame';
import { C, type } from '../theme';
import { Tap } from './motion';
import { Seal, Txt } from './ui';

// ---------------------------------------------------------------- the seal, stamped
type StampProps = { size?: number; fill: string; check: string; delay?: number; /** No sound or haptic, for moments nobody asked for. */ quiet?: boolean };

/** The seal landing on a card: it drops in oversized, hits, and sends out a ring. */
export function Stamp({ size = 50, fill, check, delay = 0, quiet }: StampProps) {
  const hit = useSharedValue(0);
  const ring = useSharedValue(0);
  useEffect(() => {
    hit.value = withDelay(delay, withSpring(1, SPRING.stamp));
    ring.value = withDelay(delay + 90, withTiming(1, { duration: 560, easing: Easing.out(Easing.cubic) }));
    return timeline([
      [
        delay + 100,
        () => {
          if (!quiet) feel('stamp', 'medium');
        },
      ],
    ]);
  }, [hit, ring, delay, quiet]);
  const seal = useAnimatedStyle(() => ({
    opacity: interpolate(hit.value, [0, 0.1], [0, 1], Extrapolation.CLAMP),
    transform: [{ scale: interpolate(hit.value, [0, 1], [2.3, 1]) }, { rotate: `${interpolate(hit.value, [0, 1], [-22, 0])}deg` }],
  }));
  const wave = useAnimatedStyle(() => ({
    opacity: ring.value === 0 ? 0 : (1 - ring.value) * 0.6,
    transform: [{ scale: 0.7 + ring.value * 1.25 }],
  }));
  return (
    <View style={{ width: size, height: size }}>
      <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: size, height: size, borderRadius: size / 2, borderWidth: 2, borderColor: fill }, wave]} />
      <Animated.View style={seal}>
        <Seal size={size} fill={fill} check={check} />
      </Animated.View>
    </View>
  );
}

// ---------------------------------------------------------------- the full card
function Field({ label, value, labelColor, valueColor }: { label: string; value: string; labelColor: string; valueColor: string }) {
  return (
    <View style={{ flex: 1, gap: 3 }}>
      <Txt numberOfLines={1} style={[type(10, 13, 700, labelColor), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>
        {label}
      </Txt>
      <Txt numberOfLines={1} style={type(15, 19, 600, valueColor)}>
        {value}
      </Txt>
    </View>
  );
}

type CardProps = {
  bg: string;
  /** Dark text on a light card. */
  ink?: boolean;
  title: string;
  label: string;
  value: string;
  fields: [string, string][];
  labelColor: string;
  stripe?: boolean;
  /** How it comes in: dropped from above, pulled up from the pocket, or already there. */
  arrive?: 'drop' | 'rise' | 'none';
  delay?: number;
  /** Stamp the seal once the card has landed. */
  stamp?: boolean;
  quietStamp?: boolean;
  /** A shorter card without the row of details. The wallet sets this itself; left out, the card only tightens a little on a short screen. */
  compact?: boolean;
  /** Makes the card pressable, with a label that says where it leads. */
  onPress?: () => void;
  pressLabel?: string;
};

/** A credential shown at full size. It arrives on a spring and a band of light crosses it once. */
export function FullCard({ bg, ink, title, label, value, fields, labelColor, stripe, arrive = 'rise', delay = 0, stamp, quietStamp, compact, onPress, pressLabel }: CardProps) {
  const text = ink ? C.ink : '#FFFFFF';
  const tight = useShort() && compact === undefined;
  const here = useSharedValue(arrive === 'none' ? 1 : 0);
  const light = useSharedValue(0);
  useEffect(() => {
    if (arrive !== 'none') here.value = withDelay(delay, withSpring(1, SPRING.card));
    light.value = withDelay(delay + 380, withTiming(1, { duration: 950, easing: Easing.inOut(Easing.quad) }));
  }, [here, light, arrive, delay]);
  const drop = arrive === 'drop';
  const land = useAnimatedStyle(() => ({
    opacity: interpolate(here.value, [0, 0.35], [0, 1], Extrapolation.CLAMP),
    transform: [{ translateY: (1 - here.value) * (drop ? -46 : 64) }, { scale: 0.95 + 0.05 * here.value }, { rotate: `${(1 - here.value) * (drop ? -2.5 : 0)}deg` }],
  }));
  const sheen = useAnimatedStyle(() => ({
    opacity: interpolate(light.value, [0, 0.15, 0.85, 1], [0, 1, 1, 0]),
    transform: [{ translateX: -170 + light.value * 640 }, { rotate: '20deg' }],
  }));
  const sealFill = ink ? C.blue : '#FFFFFF';
  const sealCheck = ink ? '#FFFFFF' : bg;
  const face = (
    <View style={{ flex: 1, borderRadius: 16, overflow: 'hidden', borderTopWidth: 1, borderColor: ink ? '#FFFFFF' : 'rgba(255,255,255,0.3)' }}>
      <LinearGradient colors={ink ? ['rgba(255,255,255,0)', 'rgba(22,46,81,0.05)'] : ['rgba(255,255,255,0.15)', 'rgba(255,255,255,0)']} start={{ x: 0, y: 0 }} end={{ x: 0.9, y: 0.9 }} style={StyleSheet.absoluteFill} />
      <Animated.View style={[{ position: 'absolute', top: -60, left: 0, width: 80, height: 340, pointerEvents: 'none' }, sheen]}>
        <LinearGradient
          colors={ink ? ['rgba(22,46,81,0)', 'rgba(22,46,81,0.07)', 'rgba(22,46,81,0)'] : ['rgba(255,255,255,0)', 'rgba(255,255,255,0.26)', 'rgba(255,255,255,0)']}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <View style={{ flex: 1, paddingHorizontal: 18, paddingTop: 15, paddingBottom: stripe ? 22 : 16 }}>
        <Txt style={type(15, 20, 600, text)}>{title}</Txt>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: compact ? 18 : tight ? 20 : 26 }}>
          <View style={{ gap: 3, flex: 1 }}>
            <Txt style={[type(10, 13, 700, labelColor), { letterSpacing: 1.1, textTransform: 'uppercase' }]}>{label}</Txt>
            <Txt numberOfLines={1} adjustsFontSizeToFit style={[type(27, 32, 700, ink ? '#162E51' : '#FFFFFF'), { letterSpacing: -0.5 }]}>
              {value}
            </Txt>
          </View>
          {stamp ? <Stamp fill={sealFill} check={sealCheck} delay={delay + 430} quiet={quietStamp} /> : <Seal fill={sealFill} check={sealCheck} />}
        </View>
        {compact ? null : (
          <View style={{ marginTop: 'auto', flexDirection: 'row', gap: 10 }}>
            {fields.map(([l, v]) => (
              <Field key={l} label={l} value={v} labelColor={labelColor} valueColor={text} />
            ))}
          </View>
        )}
      </View>
      {stripe ? (
        <View style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: 9 }}>
          <View style={{ height: 2, backgroundColor: '#D83933' }} />
          <View style={{ height: 2, backgroundColor: '#FDFDFB' }} />
          <View style={{ height: 5, backgroundColor: '#162E51' }} />
        </View>
      ) : null}
    </View>
  );
  return (
    <Animated.View style={[styles.shadow, { height: compact ? 148 : tight ? 184 : 220, marginHorizontal: 20, marginTop: 14, borderRadius: 16, backgroundColor: bg }, land]}>
      {onPress ? (
        <Tap accessibilityRole="button" accessibilityLabel={pressLabel ?? title} onPress={onPress} scale={0.985} style={{ flex: 1 }}>
          {face}
        </Tap>
      ) : (
        face
      )}
    </Animated.View>
  );
}

// ---------------------------------------------------------------- the cards tucked in the pocket
type PeekProps = { id: CardId; i: number; step: number; hidden: number; active: SharedValue<number>; pull: SharedValue<number>; onOpen: (href: string) => void };

function PeekCard({ id, i, step, hidden, active, pull, onOpen }: PeekProps) {
  const card = CARDS[id];
  const up = useSharedValue(0);
  useEffect(() => {
    up.value = withDelay(300 + i * 85, withSpring(1, SPRING.card));
  }, [up, i]);
  const place = useAnimatedStyle(() => {
    const mine = active.value === i;
    const inFront = active.value >= 0 && i > active.value;
    // The pressed card lifts; the cards in front of it dip so more of it shows.
    const move = mine ? -18 * pull.value : inFront ? 9 * Math.min(1, pull.value) : 0;
    return { transform: [{ translateY: (1 - up.value) * hidden + move }] };
  });
  return (
    <Animated.View style={[styles.shadow, { position: 'absolute', left: 0, right: 0, top: i * step, height: 220, borderRadius: 16, backgroundColor: card.bg }, place]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${card.title}, ${card.issuer}`}
        onPressIn={() => {
          active.value = i;
          pull.value = withSpring(1, SPRING.press);
        }}
        onPressOut={() => {
          if (pull.value <= 1.05) pull.value = withSpring(0, SPRING.release);
        }}
        onPress={() => {
          if (!card.href) {
            feel('tap', 'soft');
            return;
          }
          feel('cardOut', 'light');
          pull.value = withSpring(2.6, { duration: 280, dampingRatio: 1 });
          onOpen(card.href);
        }}
        style={{ flex: 1, borderRadius: 16, overflow: 'hidden', borderTopWidth: 1, borderColor: 'rgba(255,255,255,0.3)' }}>
        <LinearGradient colors={['rgba(255,255,255,0.15)', 'rgba(255,255,255,0)']} start={{ x: 0, y: 0 }} end={{ x: 0.9, y: 0.9 }} style={StyleSheet.absoluteFill} />
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', paddingVertical: Math.min(13, (step - 20) / 2), paddingHorizontal: 18 }}>
          <Txt numberOfLines={1} style={type(15, 20, 600, card.titleColor)}>
            {card.title}
          </Txt>
          <Txt numberOfLines={1} style={type(12, 20, 500, card.issuerColor)}>
            {card.issuer}
          </Txt>
        </View>
      </Pressable>
    </Animated.View>
  );
}

/** How tall the stack is for a number of cards. */
export const stackHeight = (count: number, step: number) => count * step + 12;

/**
 * The cards in the wallet's pocket. They rise out of it one after another when the wallet opens.
 * Press one and it lifts; let go and it slides out into its own screen.
 */
export function PeekStack({ ids, step }: { ids: CardId[]; step: number }) {
  const active = useSharedValue(-1);
  const pull = useSharedValue(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const height = stackHeight(ids.length, step);
  // When you come back from a card's screen, it settles back into the pocket.
  useFocusEffect(
    useCallback(() => {
      pull.value = withSpring(0, SPRING.card);
      return () => {
        if (timer.current) clearTimeout(timer.current);
      };
    }, [pull]),
  );
  const open = (href: string) => {
    timer.current = setTimeout(() => router.push(href as never), 120);
  };
  return (
    <View style={{ height, marginHorizontal: 20, marginBottom: -12, overflow: 'hidden' }}>
      {ids.map((id, i) => (
        <PeekCard key={id} id={id} i={i} step={step} hidden={height - i * step + 24} active={active} pull={pull} onOpen={open} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: { shadowColor: '#030A1E', shadowOpacity: 0.42, shadowRadius: 11, shadowOffset: { width: 0, height: 8 }, elevation: 5 },
});
