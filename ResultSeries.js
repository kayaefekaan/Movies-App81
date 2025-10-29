// src/screens/ResultSeries.js
import React from 'react';
import { SafeAreaView, StatusBar, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles';

export default function ResultSeries({ route, navigation }) {
  const liked = route.params?.liked ?? 0; // dizi için beğeni sayısı
  const likedTitles = route.params?.likedTitles ?? []; // dizi adları

  const resultDetailByCount = (c) => {
    if (c === 0) return { label: 'Şizofren', desc: 'Sıfır beğeni…', rx: 'Rastgele bir dizi seç...' };
    if (c > 0 && c <= 5) return { label: 'Manik Depresif', desc: '...', rx: 'Türleri karıştır...' };
    if (c > 5 && c <= 10) return { label: 'Üstün Zekâlı', desc: '...', rx: 'Not al...' };
    if (c > 10 && c <= 15) return { label: 'Sıradan İnsan', desc: '...', rx: 'Ara sıra zorla...' };
    if (c > 15 && c <= 19) return { label: 'İlgi Çekme Hastası', desc: '...', rx: 'Her hafta gizli menü...' };
    return { label: 'Testi Bir Daha Çöz', desc: '...', rx: 'Kartları yeniden kar.' };
  };

  const r = resultDetailByCount(liked);

  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#0B0218', '#2E0249', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <ScrollView contentContainerStyle={styles.resultsContent}>
        <Text style={styles.resultMainTitle}>SONUÇ</Text>
        <Text style={styles.resultLabel}>{r.label}</Text>

        <Text style={styles.resultSubTitle}>Tanım</Text>
        <Text style={styles.resultBody}>{r.desc}</Text>

        <Text style={styles.resultSubTitle}>Reçete</Text>
        <Text style={styles.resultRx}>{r.rx}</Text>

        {/* DİZİ TOP butonu */}
        <TouchableOpacity
          style={styles.glowBtnMid}
          onPress={() => navigation.navigate('TopSeries', { likedTitles })}
        >
          <Text style={styles.glowBtnTxt}>En Çok Beğenilen Diziler</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBack} onPress={() => navigation.replace('Home')}>
          <Text style={styles.homeBackTxt}>← Ana Ekran</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
