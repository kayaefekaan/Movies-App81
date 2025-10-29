import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles';

export default function NoTrustIntroSeries({ navigation }) {
  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0B0218', '#2E0249', '#7C3AED']} start={{x:0,y:0}} end={{x:1,y:1}} style={StyleSheet.absoluteFill} />
      <View style={styles.noTrustWrap}>
        <Text style={styles.noTrustTitle}>Tahmin etmiştim...</Text>
        <Text style={styles.noTrustSub}>Reality şovları azalt, iyi dizi seçmeyi öğren. Nasıl yaparım dersen OK.</Text>
        <TouchableOpacity style={styles.glowBtnMid} onPress={() => navigation.navigate('NoTrustListSeries')}>
          <Text style={styles.glowBtnTxt}>OK</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.homeBack} onPress={() => navigation.replace('Home')}>
          <Text style={styles.homeBackTxt}>← Ana Ekran</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
