import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withTiming, withRepeat } from 'react-native-reanimated';
import { COLORS, SIZES, FONTS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import SkeletonLoader from '../../components/SkeletonLoader';

export default function CustomerBookingScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [teamType, setTeamType] = useState('solo');
  const [payment, setPayment] = useState('upi');

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) return (
    <View style={styles.container}>
      <SkeletonLoader width="100%" height={200} borderRadius={20} style={{marginBottom: 20}} />
      <SkeletonLoader width="100%" height={80} borderRadius={20} style={{marginBottom: 20}} />
      <SkeletonLoader width="100%" height={150} borderRadius={20} style={{marginBottom: 40}} />
      <SkeletonLoader width="100%" height={56} borderRadius={100} />
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.headerTitle}>Confirm Booking</Text>
      
      {/* Service Highlight */}
      <GlassCard style={styles.serviceCard}>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Text style={{fontSize: 32, marginRight: 16}}>🍳</Text>
          <View>
            <Text style={styles.cardTitle}>Cooking Service</Text>
            <Text style={styles.cardSub}>Selected from Home</Text>
          </View>
        </View>
      </GlassCard>

      {/* Solo vs Squad Toggle */}
      <View style={styles.toggleContainer}>
        <TouchableOpacity 
          style={[styles.toggleBtn, teamType === 'solo' && styles.toggleActive]}
          onPress={() => setTeamType('solo')}
        >
          <Text style={[styles.toggleText, teamType === 'solo' && styles.toggleTextActive]}>👤 Solo</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.toggleBtn, teamType === 'squad' && styles.toggleActive]}
          onPress={() => setTeamType('squad')}
        >
          <Text style={[styles.toggleText, teamType === 'squad' && styles.toggleTextActive]}>👯 Squad</Text>
        </TouchableOpacity>
      </View>

      {/* Address */}
      <GlassCard style={{marginBottom: 24}}>
        <Text style={styles.label}>Your Address</Text>
        <TextInput 
          style={styles.input}
          placeholder="e.g. 402, Prestige Shantiniketan"
          placeholderTextColor="rgba(255,255,255,0.3)"
          value="Koramangala 4th Block, Bengaluru"
        />
        <Text style={styles.gpsLabel}>📍 Auto-filled via GPS</Text>
      </GlassCard>

      {/* Live ETA Card */}
      <LinearGradient 
        colors={['rgba(124, 58, 237, 0.15)', 'rgba(236, 72, 153, 0.15)']} 
        style={styles.etaCard}
      >
        <Text style={styles.etaTitle}>Estimated Arrival</Text>
        <Text style={styles.etaTimer}>08:45 Mins</Text>
      </LinearGradient>

      {/* Escrow Payment */}
      <Text style={styles.label}>Secure Escrow Payment (Pay Now, Release Later)</Text>
      <View style={styles.paymentChips}>
        {['upi', 'card', 'wallet'].map((mode) => (
          <TouchableOpacity 
            key={mode}
            onPress={() => setPayment(mode)}
            style={[styles.payChip, payment === mode && styles.payChipActive]}
          >
            <Text style={[styles.payChipText, payment === mode && styles.payChipTextActive]}>
              {mode.toUpperCase()}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity 
        style={styles.confirmBtn}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('CustomerLiveTracking')}
      >
        <LinearGradient
          colors={[COLORS.primary, COLORS.secondary]}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.confirmBtnGrad}
        >
          <Text style={styles.confirmBtnText}>Confirm & Book</Text>
        </LinearGradient>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.spacing * 1.5, paddingBottom: 60 },
  headerTitle: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.textMain, marginBottom: 24, marginTop: 40 },
  serviceCard: { marginBottom: 24, borderColor: COLORS.primary },
  cardTitle: { fontFamily: FONTS.semiBold, fontSize: 18, color: COLORS.textMain },
  cardSub: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textSub },
  toggleContainer: { flexDirection: 'row', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 100, padding: 4, marginBottom: 24 },
  toggleBtn: { flex: 1, paddingVertical: 12, alignItems: 'center', borderRadius: 100 },
  toggleActive: { backgroundColor: COLORS.cardBorder },
  toggleText: { fontFamily: FONTS.medium, color: COLORS.textSub },
  toggleTextActive: { color: COLORS.textMain, fontFamily: FONTS.bold },
  label: { fontFamily: FONTS.medium, color: COLORS.textMain, marginBottom: 12, fontSize: 15 },
  input: { borderBottomWidth: 1, borderBottomColor: COLORS.cardBorder, color: COLORS.textMain, fontFamily: FONTS.regular, fontSize: 16, paddingBottom: 8 },
  gpsLabel: { fontFamily: FONTS.regular, color: COLORS.success, fontSize: 12, marginTop: 12 },
  etaCard: { borderRadius: SIZES.radiusMd, padding: 24, alignItems: 'center', marginBottom: 24, borderWidth: 1, borderColor: 'rgba(124, 58, 237, 0.3)' },
  etaTitle: { fontFamily: FONTS.medium, color: COLORS.textSub, fontSize: 14, marginBottom: 4 },
  etaTimer: { fontFamily: FONTS.bold, color: COLORS.secondary, fontSize: 28 },
  paymentChips: { flexDirection: 'row', gap: 12, marginBottom: 40 },
  payChip: { flex: 1, alignItems: 'center', paddingVertical: 14, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: SIZES.radiusSm, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  payChipActive: { borderColor: COLORS.secondary, backgroundColor: 'rgba(236, 72, 153, 0.1)' },
  payChipText: { fontFamily: FONTS.semiBold, color: COLORS.textSub },
  payChipTextActive: { color: COLORS.secondary },
  confirmBtnGrad: { paddingVertical: 18, alignItems: 'center', borderRadius: 100 },
  confirmBtnText: { fontFamily: FONTS.bold, color: COLORS.textMain, fontSize: 18 },
});
