import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, SIZES } from '../../../theme';
import GlassCard from '../../../components/GlassCard';

export default function RoleSelectionScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Sakhi Services</Text>
      <Text style={styles.subtitle}>Choose your app experience</Text>
      
      <TouchableOpacity 
        style={styles.cardBtn} 
        activeOpacity={0.8}
        onPress={() => navigation.navigate('CustomerApp')}
      >
        <GlassCard style={styles.card}>
          <Text style={styles.emoji}>👤</Text>
          <Text style={styles.cardTitle}>Customer App</Text>
          <Text style={styles.cardDesc}>Book a Sakhi right now</Text>
        </GlassCard>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.cardBtn} 
        activeOpacity={0.8}
        onPress={() => navigation.navigate('WorkerApp')}
      >
        <GlassCard style={styles.card}>
          <Text style={styles.emoji}>👩</Text>
          <Text style={styles.cardTitle}>Worker App</Text>
          <Text style={styles.cardDesc}>Go online and start earning</Text>
        </GlassCard>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    padding: SIZES.spacing * 2,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: 28,
    color: COLORS.textMain,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: FONTS.regular,
    fontSize: 16,
    color: COLORS.textSub,
    textAlign: 'center',
    marginBottom: 40,
  },
  cardBtn: {
    marginBottom: 20,
  },
  card: {
    alignItems: 'center',
    padding: 30,
  },
  emoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  cardTitle: {
    fontFamily: FONTS.semiBold,
    fontSize: 20,
    color: COLORS.textMain,
    marginBottom: 4,
  },
  cardDesc: {
    fontFamily: FONTS.regular,
    fontSize: 14,
    color: COLORS.textSub,
  },
});
