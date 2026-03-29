import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withSpring, withDelay } from 'react-native-reanimated';
import { COLORS, SIZES, FONTS } from '../../theme';
import GlassCard from '../../components/GlassCard';

export default function CustomerJobDoneScreen({ navigation }) {
  const scale = useSharedValue(0.5);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1, { damping: 10, stiffness: 100 });
    opacity.value = withDelay(300, withTiming(1, { duration: 500 }));
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Animated.View style={[styles.header, animatedStyle]}>
        <Text style={styles.confetti}>🎉</Text>
        <Text style={styles.title}>Job Completed!</Text>
        <Text style={styles.subtitle}>Your requested service is done.</Text>
      </Animated.View>

      <GlassCard style={styles.ratingCard}>
        <Text style={styles.rateTitle}>How was Priya's service?</Text>
        <View style={styles.stars}>
          {['★','★','★','★','★'].map((star, i) => (
            <Text key={i} style={styles.star}>{star}</Text>
          ))}
        </View>
        <View style={styles.feedbackChips}>
          {['Fast', 'Professional', 'Hygienic', 'Polite'].map((chip) => (
            <TouchableOpacity key={chip} style={styles.chip}>
              <Text style={styles.chipText}>{chip}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </GlassCard>

      <View style={styles.billSummary}>
        <Text style={styles.billTitle}>Bill Summary</Text>
        <View style={styles.row}><Text style={styles.text}>Cooking Service</Text><Text style={styles.text}>₹149</Text></View>
        <View style={styles.row}><Text style={styles.text}>Platform Fee</Text><Text style={styles.text}>₹9</Text></View>
        <View style={[styles.row, { borderTopWidth: 1, borderColor: COLORS.cardBorder, paddingTop: 16, marginTop: 8 }]}>
          <Text style={styles.totalText}>Total Paid via Escrow</Text>
          <Text style={styles.totalAmount}>₹158</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.bookAgainBtn}>
        <LinearGradient colors={['rgba(124, 58, 237, 0.2)', 'rgba(236, 72, 153, 0.2)']} style={styles.bookAgainGrad}>
          <Text style={styles.bookAgainText}>❤️ Add Priya to Favorites</Text>
        </LinearGradient>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.doneBtn}
        onPress={() => navigation.navigate('CustomerHome')}
      >
        <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.doneGrad}>
          <Text style={styles.doneBtnText}>Done</Text>
        </LinearGradient>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.spacing * 1.5, alignItems: 'center', paddingTop: 80 },
  header: { alignItems: 'center', marginBottom: 40 },
  confetti: { fontSize: 80, marginBottom: 16 },
  title: { fontFamily: FONTS.bold, fontSize: 32, color: COLORS.textMain, marginBottom: 8 },
  subtitle: { fontFamily: FONTS.medium, fontSize: 16, color: COLORS.textSub },
  ratingCard: { width: '100%', alignItems: 'center', paddingVertical: 30, marginBottom: 24 },
  rateTitle: { fontFamily: FONTS.semiBold, fontSize: 18, color: COLORS.textMain, marginBottom: 16 },
  stars: { flexDirection: 'row', gap: 12, marginBottom: 24 },
  star: { fontSize: 40, color: '#FBBF24' },
  feedbackChips: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  chip: { backgroundColor: 'rgba(255,255,255,0.1)', paddingHorizontal: 16, paddingVertical: 8, borderRadius: 100 },
  chipText: { fontFamily: FONTS.medium, color: COLORS.textSub },
  billSummary: { width: '100%', backgroundColor: 'rgba(255,255,255,0.02)', padding: 24, borderRadius: SIZES.radiusMd, marginBottom: 24 },
  billTitle: { fontFamily: FONTS.bold, color: COLORS.textMain, fontSize: 18, marginBottom: 16 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  text: { fontFamily: FONTS.regular, color: COLORS.textSub, fontSize: 15 },
  totalText: { fontFamily: FONTS.bold, color: COLORS.textMain, fontSize: 16 },
  totalAmount: { fontFamily: FONTS.bold, color: COLORS.secondary, fontSize: 20 },
  bookAgainBtn: { width: '100%', marginBottom: 16 },
  bookAgainGrad: { paddingVertical: 16, borderRadius: 100, alignItems: 'center', borderWidth: 1, borderColor: COLORS.secondary },
  bookAgainText: { fontFamily: FONTS.bold, color: COLORS.secondary, fontSize: 16 },
  doneBtn: { width: '100%', marginBottom: 40 },
  doneGrad: { paddingVertical: 18, borderRadius: 100, alignItems: 'center' },
  doneBtnText: { fontFamily: FONTS.bold, color: COLORS.textMain, fontSize: 18 },
});
