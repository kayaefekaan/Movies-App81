import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/styles';

export default function Pill({ text }) {
  return (
    <View style={styles.pill}>
      <Text style={styles.pillText}>{text}</Text>
    </View>
  );
}
