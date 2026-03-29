import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView } from 'react-native';
import { COLORS, SIZES, FONTS } from '../../theme';
import GlassCard from '../../components/GlassCard';
import GradientButton from '../../components/GradientButton';
import SkeletonLoader from '../../components/SkeletonLoader';

export default function WorkerHomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  if (loading) return (
    <View style={styles.container}>
      <SkeletonLoader width="100%" height={120} borderRadius={20} style={{marginBottom: 20}} />
      <SkeletonLoader width="100%" height={160} borderRadius={20} style={{marginBottom: 20}} />
      <SkeletonLoader width="100%" height={80} borderRadius={16} style={{marginBottom: 12}} />
      <SkeletonLoader width="100%" height={80} borderRadius={16} />
    </View>
  );

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <GlassCard style={[styles.statusCard, isOnline && styles.statusCardOnline]}>
        <View style={styles.statusRow}>
          <View>
            <Text style={styles.statusTitle}>{isOnline ? 'You are ONLINE' : 'You are OFFLINE'}</Text>
            <Text style={styles.statusSub}>{isOnline ? 'Waiting for jobs nearby...' : 'Go online to get jobs'}</Text>
          </View>
          <Switch
            value={isOnline}
            onValueChange={(val) => {
              setIsOnline(val);
              if(val) {
                // Mock receiving a job after 3 seconds of going online
                setTimeout(() => navigation.navigate('WorkerJobAlert'), 3000);
              }
            }}
            trackColor={{ false: 'rgba(255,255,255,0.2)', true: COLORS.success }}
            thumbColor={'#FFF'}
            style={{ transform: [{ scaleX: 1.2 }, { scaleY: 1.2 }] }}
          />
        </View>
      </GlassCard>

      <View style={styles.dashboardGrid}>
        <GlassCard style={styles.dashCard}>
          <Text style={styles.dashLabel}>Today's Earnings</Text>
          <Text style={styles.dashValue}>₹850</Text>
        </GlassCard>
        <GlassCard style={styles.dashCard}>
           <Text style={styles.dashLabel}>Jobs Done</Text>
           <Text style={styles.dashValue}>4</Text>
        </GlassCard>
      </View>

      <GlassCard style={styles.walletCard}>
        <Text style={styles.walletTitle}>Wallet Balance</Text>
        <Text style={styles.walletAmount}>₹3,450</Text>
        <GradientButton title="Withdraw to Bank" style={styles.withdrawBtn} />
      </GlassCard>

      <Text style={styles.historyTitle}>Recent Jobs</Text>
      <GlassCard style={styles.historyItem}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.historyName}>Cooking • HSR Layout</Text>
          <Text style={styles.historyPrice}>+₹149</Text>
        </View>
        <Text style={styles.historyTime}>Today, 10:30 AM</Text>
      </GlassCard>
      <GlassCard style={styles.historyItem}>
        <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
          <Text style={styles.historyName}>Cleaning • Koramangala</Text>
          <Text style={styles.historyPrice}>+₹129</Text>
        </View>
        <Text style={styles.historyTime}>Yesterday, 4:15 PM</Text>
      </GlassCard>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.spacing * 1.5, paddingTop: 60 },
  statusCard: { marginBottom: 24, paddingVertical: 24 },
  statusCardOnline: { borderColor: COLORS.success, backgroundColor: 'rgba(34, 197, 94, 0.1)' },
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  statusTitle: { fontFamily: FONTS.bold, fontSize: 24, color: COLORS.textMain, marginBottom: 4 },
  statusSub: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textSub },
  dashboardGrid: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  dashCard: { flex: 1, alignItems: 'center', paddingVertical: 24 },
  dashLabel: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textSub, marginBottom: 8 },
  dashValue: { fontFamily: FONTS.bold, fontSize: 28, color: COLORS.textMain },
  walletCard: { marginBottom: 32, alignItems: 'center', paddingVertical: 30, borderColor: COLORS.secondary },
  walletTitle: { fontFamily: FONTS.medium, fontSize: 16, color: COLORS.textSub, marginBottom: 8 },
  walletAmount: { fontFamily: FONTS.bold, fontSize: 40, color: COLORS.secondary, marginBottom: 20 },
  withdrawBtn: { width: '100%' },
  historyTitle: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.textMain, marginBottom: 16 },
  historyItem: { marginBottom: 12, paddingVertical: 16 },
  historyName: { fontFamily: FONTS.semiBold, fontSize: 15, color: COLORS.textMain },
  historyPrice: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.success },
  historyTime: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textSub, marginTop: 4 },
});
