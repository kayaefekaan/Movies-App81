import React, { useEffect, useState } from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from '../styles/styles';
import anim from '../constants/anim';
import { stars32 } from '../constants/data';

const STAR_VOTES_KEY = 'starVotes_v1';

const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};


const makeFallback = (name) =>
  `https://placehold.co/400x520?text=${encodeURIComponent(name)}`;

const fixHttpsAndEncode = (u) => {
  if (!u) return '';
  try {
    const https = String(u).replace('http://', 'https://');
    // encodeURI Türkçe karakterleri ve boşlukları güvene alır
    return encodeURI(https);
  } catch {
    return '';
  }
};

function SafeImg({ uri, name, style }) {
  const initial = fixHttpsAndEncode(uri) || makeFallback(name);
  const [src, setSrc] = useState(initial);
  return (
    <Image
      source={{ uri: src }}
      style={style}
      onError={() => setSrc(makeFallback(name))}
    />
  );
}
// ----------------------------------------------------------

export default function StarScreen({ navigation }) {
  const [starStage, setStarStage] = useState(32);
  const [starRound, setStarRound] = useState([]);
  const [starIndex, setStarIndex] = useState(0);
  const [starNext, setStarNext] = useState([]);
  const [starVotes, setStarVotes] = useState({});

  useEffect(() => {
    AsyncStorage.getItem(STAR_VOTES_KEY).then((v) => {
      if (!v) return;
      try {
        const parsed = JSON.parse(v);
        if (parsed && typeof parsed === 'object') setStarVotes(parsed);
      } catch {}
    });
  }, []);

  useEffect(() => {
    setStarStage(32);
    setStarRound(shuffle(stars32));
    setStarIndex(0);
    setStarNext([]);
  }, []);

  const saveVotes = async (next) => {
    setStarVotes(next);
    try {
      await AsyncStorage.setItem(STAR_VOTES_KEY, JSON.stringify(next));
    } catch {}
  };

  const pickStar = (winner) => {
    const newVotes = { ...starVotes, [winner.name]: (starVotes[winner.name] || 0) + 1 };
    saveVotes(newVotes);

    const next = [...starNext, winner];
    const i = starIndex + 2; // sonraki eşleşmeye geç
    const finishedPairing = i >= starRound.length;

    if (!finishedPairing) {
      setStarNext(next);
      setStarIndex(i);
      return;
    }

    const newStage = starStage / 2;
    if (newStage >= 1) {
      setStarRound(next);
      setStarNext([]);
      setStarIndex(0);
      setStarStage(newStage);

      if (newStage === 1) {
        navigation.replace('StarTop8');
      }
    }
  };

  const a = starRound[starIndex];
  const b = starRound[starIndex + 1];
  const totalPairs = Math.max(1, starRound.length / 2);
  const currentPair = Math.floor(starIndex / 2) + 1;

  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#0B0218', '#2E0249', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.starWrap}>
        <Text style={styles.starTitle}>Yıldız Arenası</Text>
        <Text style={styles.starStageTxt}>
          {starStage} ⟶ {starStage / 2 >= 1 ? starStage / 2 : 1}
        </Text>
        <Text style={styles.starProg}>{currentPair}/{totalPairs}</Text>

        <View style={styles.vsRow}>
          {a && (
            <TouchableOpacity style={styles.starCard} onPress={() => pickStar(a)}>
              <SafeImg uri={a.photo} name={a.name} style={styles.starPhoto} />
              <Text style={styles.starName} numberOfLines={1}>{a.name}</Text>
            </TouchableOpacity>
          )}
          {b && (
            <TouchableOpacity style={styles.starCard} onPress={() => pickStar(b)}>
              <SafeImg uri={b.photo} name={b.name} style={styles.starPhoto} />
              <Text style={styles.starName} numberOfLines={1}>{b.name}</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={{ alignItems: 'center', marginTop: 12, marginBottom: 6 }}>
          <LottieView
            source={anim.fighting}
            autoPlay
            loop
            style={{ width: 120, height: 120, opacity: 0.9 }}
          />
        </View>

        <TouchableOpacity onPress={() => navigation.replace('Home')} style={styles.homeBack}>
          <Text style={styles.homeBackTxt}>← Ana Ekran</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
