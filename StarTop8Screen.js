import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from '../styles/styles';
import { stars32 } from '../constants/data';
import LoadingOverlay from '../components/LoadingOverlay';
import TimedCelebration from '../components/TimedCelebration';

const STAR_VOTES_KEY = 'starVotes_v1';

export default function StarTop8Screen({ navigation }) {
  const [top8, setTop8] = useState([]);
  const [loading, setLoading] = useState(false);

  const computeTop8 = (votesObj) => {
    const totals = Object.values(votesObj).reduce((a, b) => a + b, 0);
    const merged = stars32.map((s) => {
      const v = votesObj[s.name] || 0;
      const pct = totals > 0 ? Math.round((v / totals) * 100) : 0;
      return { ...s, votes: v, pct };
    });
    merged.sort((a, b) => b.votes - a.votes || b.pct - a.pct);
    return merged.slice(0, 8);
  };

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const v = await AsyncStorage.getItem(STAR_VOTES_KEY);
        const parsed = v ? JSON.parse(v) : {};
        setTop8(computeTop8(parsed));
      } catch {
        setTop8(computeTop8({}));
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#0B0218', '#2E0249', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.top8Wrap}>
        <Text style={styles.top8Title}>Top 8</Text>
        <View style={styles.top8List}>
          {top8.map((s, i) => (
            <View key={i} style={styles.top8Item}>
              <Text style={styles.rankNo}>{i + 1}.</Text>
              <Image source={{ uri: s.photo }} style={styles.top8Avatar} />
              <View style={styles.top8Info}>
                <Text style={styles.top8Name} numberOfLines={1}>{s.name}</Text>
                <Text style={styles.top8Pct}>{s.pct}% oy</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.glowBtnMid} onPress={() => navigation.replace('Home')}>
          <Text style={styles.glowBtnTxt}>Ana sayfaya dön</Text>
        </TouchableOpacity>
      </View>

      <LoadingOverlay visible={loading} label="Top 8 hesaplanıyor..." />
      <TimedCelebration />
    </SafeAreaView>
  );
}
