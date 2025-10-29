import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import LottieView from 'lottie-react-native';
import anim from '../constants/anim';
import styles from '../styles/styles';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0B0218', '#2E0249', '#7C3AED']} start={{x:0,y:0}} end={{x:1,y:1}} style={StyleSheet.absoluteFill} />
      <View style={styles.homeWrap}>
        <View style={styles.titleStage}>
          <LottieView source={anim.aiLoading} autoPlay loop style={styles.titleAnim} />
          <View style={styles.titleBadge}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={styles.appTitle}>SineSeç</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.homeBtnPrimary} onPress={() => navigation.navigate('Intro')}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <LottieView source={anim.untitled} autoPlay loop style={{ width: 42, height: 42 }} />
            <Text style={styles.homeBtnTxt}>Film zevklerine göre karakter analizi</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBtnTertiary} onPress={() => navigation.navigate('IntroSeries')}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <LottieView source={anim.untitled} autoPlay loop style={{ width: 42, height: 42 }} />
            <Text style={styles.homeBtnTxt}>Dizi zevklerine göre karakter analizi</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.homeBtnSecondary} onPress={() => navigation.navigate('Star')}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <LottieView source={anim.swordFight} autoPlay loop style={{ width: 42, height: 42 }} />
            <Text style={styles.homeBtnTxt}>Yıldız Arenası</Text>
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
