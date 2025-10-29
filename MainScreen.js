
import React, { useRef, useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Swiper from 'react-native-deck-swiper';
import LottieView from 'lottie-react-native';
import styles from '../styles/styles';
import anim from '../constants/anim';
import { movies } from '../constants/data';
import Pill from '../components/Pill';
import { enrichPostersForList } from '../utils/posterEnricher';

export default function MainScreen({ navigation }) {
  const [liked, setLiked] = useState(0);
  const [likeBurst, setLikeBurst] = useState(false);
  const [nopeBurst, setNopeBurst] = useState(false);
  const [tasteWarn, setTasteWarn] = useState(false);
  const [likedTitles, setLikedTitles] = useState([]);
  const [nopeCount, setNopeCount] = useState(0);

  const swiperRef = useRef(null);

  const [cards, setCards] = useState(movies);
  const [loadingPosters, setLoadingPosters] = useState(false);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setLoadingPosters(true);
        const updated = await enrichPostersForList(movies, { type: 'movie' });
        if (alive) setCards(updated);
      } finally {
        if (alive) setLoadingPosters(false);
      }
    })();
    return () => { alive = false; };
  }, []);

  const onSwipeRight = (cardIndex) => {
    setLiked((n) => n + 1);

    const t = cards[cardIndex]?.title;
    if (t) setLikedTitles((arr) => [...arr, t]);
    setLikeBurst(true);
  };

  const onSwipeLeft = () => {
    setNopeCount((c) => {
      const n = c + 1;
      if (n > 4) {
        setTasteWarn(true);
        setTimeout(() => setTasteWarn(false), 2000);
      }
      return n;
    });
    setNopeBurst(true);
  };

  const onSwipedAll = () => {
    navigation.replace('Result', { liked, likedTitles });
  };

  return (
    <SafeAreaView style={styles.full}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#0B0218', '#2E0249', '#7C3AED']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.deckWrap}>
        <View style={styles.switchRow}>
          <Text style={styles.switchLabel}>SwipeList</Text>
          <LottieView source={anim.ticket} autoPlay loop style={{ width: 30, height: 30, marginLeft: 10 }} />
        </View>

        <View style={styles.cardWrap}>
          <Swiper
            ref={swiperRef}
        
            cards={cards}
            renderCard={(m) =>
              m ? (
                <View style={styles.card}>
                  <Image
                    source={{
                      uri: ((m.poster || 'https://via.placeholder.com/300x450.png?text=Poster') + '').replace('http://', 'https://'),
                    }}
                    style={styles.cardImage}
                  />
                  <View style={styles.cardDetails}>
                    <View style={styles.titleRow}>
                      <Text style={styles.cardTitle} numberOfLines={1}>
                        {m.title}
                      </Text>
                      <Pill text={String(m.year)} />
                    </View>
                    <Pill text={m.genre} />
                    <Text style={styles.cardDesc} numberOfLines={3}>
                      {m.description}
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={[styles.card, { alignItems: 'center', justifyContent: 'center' }]}>
                  <Text style={{ color: '#fff' }}>Yükleniyor…</Text>
                </View>
              )
            }
            onSwipedRight={(i) => onSwipeRight(i)}
            onSwipedLeft={onSwipeLeft}
            onSwipedAll={onSwipedAll}
            backgroundColor={'transparent'}
            stackSize={3}
            verticalSwipe={false}
            cardVerticalMargin={10}
            cardHorizontalMargin={0}
            containerStyle={styles.swiperBox}
          />
        </View>
      </View>


      <View style={styles.centerFx}>
        {likeBurst ? (
          <LottieView
            source={anim.like}
            autoPlay
            loop={false}
            onAnimationFinish={() => setLikeBurst(false)}
            style={{ width: 128, height: 128 }}
          />
        ) : null}
        {nopeBurst ? (
          <LottieView
            source={anim.nope}
            autoPlay
            loop={false}
            onAnimationFinish={() => setNopeBurst(false)}
            style={{ width: 128, height: 128 }}
          />
        ) : null}
      </View>

  
      <View style={styles.actionBar}>
        <TouchableOpacity style={styles.fabNo} onPress={() => swiperRef.current?.swipeLeft()}>
          <Text style={styles.fabTxt}>✕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.fabYes} onPress={() => swiperRef.current?.swipeRight()}>
          <Text style={styles.fabTxt}>❤</Text>
        </TouchableOpacity>
      </View>

 
      {tasteWarn && (
        <View style={styles.warnWrap} pointerEvents="none">
          <View style={styles.warnBox}>
            <Text style={styles.warnTxt}>film zevklerin olduğunu düşünmüyorum</Text>
          </View>
        </View>
      )}

 
      {loadingPosters ? (
        <View style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' }}>
          <LottieView source={anim.loadingBear} autoPlay loop style={{ width: 160, height: 160 }} /> 
          <Text style={{ color: '#fff', fontWeight: '800' }}>Filmler hazırlanıyor…</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
