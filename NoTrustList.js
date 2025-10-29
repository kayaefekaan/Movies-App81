import React from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import styles from '../styles/styles';

export default function NoTrustList({ navigation }) {
  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient colors={['#0B0218', '#2E0249', '#7C3AED']} start={{x:0,y:0}} end={{x:1,y:1}} style={StyleSheet.absoluteFill} />
      <View style={styles.noTrustListWrap}>
        <Text style={styles.noTrustListTitle}>Film Önerileri</Text>
        {['Recep İvedik 1','Recep İvedik 2','Recep İvedik 3','Recep İvedik 4','Recep İvedik 5','Recep İvedik 6','Recep İvedik 7'].map((f,i)=>(
          <Text key={i} style={styles.movieSuggest}>• {f}</Text>
        ))}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Intro')}>
          <Text style={styles.backTxt}>← Geri</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
