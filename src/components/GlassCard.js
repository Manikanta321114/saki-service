import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, SIZES } from '../theme';

export default function GlassCard({ children, style }) {
  return (
    <View style={[styles.card, style]}>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.cardBg,
    borderColor: COLORS.cardBorder,
    borderWidth: 1,
    borderRadius: SIZES.radiusMd,
    padding: SIZES.spacing,
    overflow: 'hidden',
  },
});
