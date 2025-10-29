// src/screens/ResultScreen.js
import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles';

export default function ResultScreen({ route, navigation }) {
  const liked = route.params?.liked ?? 0;
  const likedTitles = route.params?.likedTitles ?? [];

  const resultDetailByCount = (c) => {
    if (c === 0) return { label: 'Şizofren', desc: 'Sıfır beğeni…', rx: 'Rastgele bir film seç...' };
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

        {/* SADECE FİLM TOP'a götür */}
        <TouchableOpacity
          style={styles.glowBtnMid}
          onPress={() => navigation.navigate('TopMovies', { likedTitles })}
        >
          <Text style={styles.glowBtnTxt}>En Çok Beğenilenler</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBack} onPress={() => navigation.replace('Home')}>
          <Text style={styles.homeBackTxt}>← Ana Ekran</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
