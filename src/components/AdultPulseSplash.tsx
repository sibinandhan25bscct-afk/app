import { useEffect, useState } from 'react';
import {
  Animated,
  Easing,
  Image,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { palette, spacing, typography } from '../theme/tokens';

interface AdultPulseSplashProps {
  onFinish: () => void;
}

export function AdultPulseSplash({ onFinish }: AdultPulseSplashProps) {
  const [entrance] = useState(() => new Animated.Value(0));
  const [pulse] = useState(() => new Animated.Value(0));
  const [loading] = useState(() => new Animated.Value(0));
  const [opacity] = useState(() => new Animated.Value(1));

  useEffect(() => {
    Animated.timing(entrance, {
      toValue: 1,
      duration: 650,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();

    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 700,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    pulseAnimation.start();

    Animated.timing(loading, {
      toValue: 1,
      duration: 1800,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    const finishTimer = setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 450,
        useNativeDriver: true,
      }).start(({ finished }) => {
        if (finished) onFinish();
      });
    }, 1900);

    return () => {
      clearTimeout(finishTimer);
      pulseAnimation.stop();
    };
  }, [entrance, loading, onFinish, opacity, pulse]);

  const pulseScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.08],
  });
  const loadingWidth = loading.interpolate({
    inputRange: [0, 1],
    outputRange: ['8%', '100%'],
  });

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <Animated.View
        style={[
          styles.brandBlock,
          {
            opacity: entrance,
            transform: [
              {
                translateY: entrance.interpolate({
                  inputRange: [0, 1],
                  outputRange: [18, 0],
                }),
              },
              { scale: pulseScale },
            ],
          },
        ]}
      >
        <View style={styles.logoFrame}>
          <Image
            source={require('../../assets/splash-icon.mobile.png')}
            style={styles.logo}
            resizeMode="contain"
            accessibilityLabel="AdultPulse logo"
          />
        </View>
        <Text style={styles.name}>AdultPulse</Text>
        <Text style={styles.tagline}>Empowering Adults Through Literacy</Text>
      </Animated.View>

      <View style={styles.loader} accessibilityRole="progressbar" accessibilityLabel="Loading">
        <Animated.View style={[styles.loaderFill, { width: loadingWidth }]} />
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFill,
    backgroundColor: palette.navy900,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
  },
  brandBlock: {
    alignItems: 'center',
  },
  logoFrame: {
    width: 170,
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 170,
    height: 170,
  },
  name: {
    color: palette.white,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: 0.3,
    marginTop: spacing.sm,
  },
  tagline: {
    color: palette.cyan400,
    fontSize: typography.label,
    textAlign: 'center',
    marginTop: spacing.sm,
  },
  loader: {
    position: 'absolute',
    bottom: 64,
    width: 168,
    height: 4,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    overflow: 'hidden',
  },
  loaderFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: palette.cyan500,
  },
});
