import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import styles from '../styles/styles';
import anim from '../constants/anim';

export default function IntroSeries({ navigation }) {
  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0B0218', '#2E0249', '#7C3AED']} start={{x:0,y:0}} end={{x:1,y:1}} style={StyleSheet.absoluteFill} />
      <View style={styles.introWrap}>
        <View style={styles.heroBox}><Text style={styles.heroTitle}>Dizi zevklerine göre karakter analizi</Text></View>
        <Text style={styles.introTitle}>Dizi zevklerine güveniyor musun?</Text>
        <View style={styles.introRow}>
          <LottieView source={anim.theatre} autoPlay loop style={{ width: 92, height: 92, marginRight: 12, opacity: 0.95 }} />
          <View style={styles.introBtns}>
            <TouchableOpacity style={styles.glowBtnYes} onPress={() => navigation.navigate('MainSeries')}>
              <Text style={styles.glowBtnTxt}>Evet</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.glowBtnNo} onPress={() => navigation.navigate('NoTrustIntroSeries')}>
              <Text style={styles.glowBtnTxt}>Hayır</Text>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity style={styles.homeBack} onPress={() => navigation.replace('Home')}>
          <Text style={styles.homeBackTxt}>← Ana Ekran</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
