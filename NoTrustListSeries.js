import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles';

export default function NoTrustListSeries({ navigation }) {
  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0B0218', '#2E0249', '#7C3AED']} start={{x:0,y:0}} end={{x:1,y:1}} style={StyleSheet.absoluteFill} />
      <View style={styles.noTrustListWrap}>
        <Text style={styles.noTrustListTitle}>Dizi Önerileri</Text>
        {['Leyla ile Mecnun','Behzat Ç.','Ezel','Gibi','Masum','Bir Başkadır','Avrupa Yakası'].map((f,i)=>(
          <Text key={i} style={styles.movieSuggest}>• {f}</Text>
        ))}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.replace('IntroSeries')}>
          <Text style={styles.backTxt}>← Geri</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
