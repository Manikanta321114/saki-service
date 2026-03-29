import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, Easing, runOnJS } from 'react-native-reanimated';
import { COLORS, SIZES, FONTS } from '../../theme';
import GlassCard from '../../components/GlassCard';

export default function WorkerJobAlertScreen({ navigation }) {
  const [timeLeft, setTimeLeft] = useState(30);
  const progress = useSharedValue(1);

  useEffect(() => {
    progress.value = withTiming(0, { duration: 30000, easing: Easing.linear }, (finished) => {
      if(finished) {
        runOnJS(handleMissed)();
      }
    });

    const timer = setInterval(() => {
      setTimeLeft(p => p > 0 ? p - 1 : 0);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleMissed = () => {
    if(navigation.isFocused()){
      navigation.goBack();
    }
  };

  const animatedProgress = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`
  }));

  return (
    <View style={styles.container}>
      {/* Background Pulse Effect */}
      <View style={styles.pulseBg} />

      <Text style={styles.alertTitle}>New Job Alert!</Text>
      
      <GlassCard style={styles.jobCard}>
        <View style={styles.header}>
          <Text style={styles.emoji}>🍳</Text>
          <View>
            <Text style={styles.serviceName}>Cooking Service</Text>
            <Text style={styles.distance}>1.2 km away • 8 mins</Text>
          </View>
          <Text style={styles.price}>₹149</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.customerInfo}>
          <Text style={styles.cLabel}>Customer</Text>
          <Text style={styles.cName}>Anjali K. • ⭐ 4.8</Text>
          <Text style={styles.cAddress}>Prestige Shantiniketan, Tower B</Text>
        </View>
      </GlassCard>

      <Text style={styles.timerText}>{timeLeft}s remaining</Text>
      
      <View style={styles.progressBarBg}>
        <Animated.View style={[styles.progressBarFill, animatedProgress]} />
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.declineBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.declineText}>Decline</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.acceptBtn} onPress={() => navigation.navigate('WorkerNavigation')}>
          <LinearGradient colors={['#22C55E', '#15803D']} style={styles.acceptGrad}>
            <Text style={styles.acceptText}>ACCEPT JOB</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'rgba(15, 10, 30, 0.95)', justifyContent: 'center', padding: SIZES.spacing * 1.5 },
  pulseBg: { position: 'absolute', top: '10%', left: '10%', width: '80%', height: '80%', backgroundColor: COLORS.primary, borderRadius: 500, opacity: 0.15, filter: 'blur(100px)' },
  alertTitle: { fontFamily: FONTS.bold, fontSize: 32, color: COLORS.textMain, textAlign: 'center', marginBottom: 40 },
  jobCard: { padding: 24, marginBottom: 40, borderColor: COLORS.secondary, borderWidth: 2 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  emoji: { fontSize: 40, marginRight: 16 },
  serviceName: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.textMain },
  distance: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textSub },
  price: { fontFamily: FONTS.bold, fontSize: 28, color: COLORS.success, marginLeft: 'auto' },
  divider: { height: 1, backgroundColor: COLORS.cardBorder, marginBottom: 20 },
  customerInfo: { gap: 4 },
  cLabel: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textSub },
  cName: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.textMain },
  cAddress: { fontFamily: FONTS.regular, fontSize: 14, color: COLORS.textSub },
  timerText: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.secondary, textAlign: 'center', marginBottom: 12 },
  progressBarBg: { height: 8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden', marginBottom: 40 },
  progressBarFill: { height: '100%', backgroundColor: COLORS.secondary },
  actionRow: { flexDirection: 'row', gap: 16 },
  declineBtn: { flex: 0.8, backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 100, alignItems: 'center', justifyContent: 'center' },
  declineText: { fontFamily: FONTS.semiBold, fontSize: 16, color: COLORS.textMain },
  acceptBtn: { flex: 1.2 },
  acceptGrad: { paddingVertical: 18, borderRadius: 100, alignItems: 'center' },
  acceptText: { fontFamily: FONTS.bold, fontSize: 18, color: '#FFF' },
});
