
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import LottieView from 'lottie-react-native';
import anim from '../constants/anim';
import styles from '../styles/styles';

export default function TimedCelebration() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(t);
  }, []);
  if (!show) return null;
  return (
    <View style={styles.celeOverlay} pointerEvents="none">
      <LottieView source={anim.celebrations} autoPlay loop style={{ width: 280, height: 280 }} />
    </View>
  );
}
