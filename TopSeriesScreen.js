import React, { useMemo, useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles';
import { series } from '../constants/data';
import LoadingOverlay from '../components/LoadingOverlay';
import TimedCelebration from '../components/TimedCelebration';

export default function TopSeriesScreen({ route, navigation }) {
  const likedSeriesTitles = route?.params?.likedSeriesTitles ?? [];
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(t);
  }, []);

  const top5 = useMemo(() => {
    const counts = likedSeriesTitles.reduce((acc, t) => { acc[t] = (acc[t] || 0) + 1; return acc; }, {});
    return series
      .slice()
      .sort((a, b) => (counts[b.title] || 0) - (counts[a.title] || 0))
      .slice(0, 5);
  }, [likedSeriesTitles]);

  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#0B0218', '#2E0249', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.topWrap}>
        <Text style={styles.topTitle}>Top 5 Dizi</Text>

        <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false} contentContainerStyle={styles.topScroll}>
          {(loading ? series.slice(0, 5) : top5).map((m, i) => (
            <View key={i} style={styles.topCard}>
              <Image 
                source={{ 
                  uri: ((m.poster || 'https://via.placeholder.com/300x450.png?text=Poster') + '').replace('http://', 'https://')
                }} 
                style={styles.topImage} 
              />
              <View style={styles.topDetails}>
                <Text style={styles.topName} numberOfLines={1}>{m.title}</Text>
                <Text style={styles.topMeta}>{m.genre} • {m.year}</Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <TouchableOpacity style={styles.homeBack} onPress={() => navigation.replace('Home')}>
          <Text style={styles.homeBackTxt}>← Ana Ekran</Text>
        </TouchableOpacity>
      </View>

      <LoadingOverlay visible={loading} label="Top 5 diziler getiriliyor..." />
      <TimedCelebration />
    </SafeAreaView>
  );
}
