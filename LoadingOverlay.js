
import React from 'react';
import { View, Text } from 'react-native';
import LottieView from 'lottie-react-native';
import anim from '../constants/anim';
import styles from '../styles/styles';

export default function LoadingOverlay({ visible, label = 'Yükleniyor...' }) {
  if (!visible) return null;
  return (
    <View style={styles.loadingOverlay} pointerEvents="none">
      <LottieView source={anim.loadingBear} autoPlay loop style={{ width: 160, height: 160, marginBottom: 8 }} />
      <Text style={styles.loadingText}>{label}</Text>
    </View>
  );
}
