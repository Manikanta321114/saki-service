import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS } from '../../theme';
import GlassCard from '../../components/GlassCard';

const { width } = Dimensions.get('window');

export default function CustomerLiveTrackingScreen({ navigation }) {
  // Mock live ETA state
  const [eta, setEta] = useState(6);

  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => (prev > 0 ? prev - 1 : 0));
    }, 10000); // Dec tick for demo
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: 12.9716,
          longitude: 77.5946,
          latitudeDelta: 0.02,
          longitudeDelta: 0.02,
        }}
        userInterfaceStyle="dark"
        customMapStyle={mapStyleDark}
      >
        <Marker coordinate={{ latitude: 12.9716, longitude: 77.5946 }}>
            <View style={styles.customerPin} />
        </Marker>
        {/* Mock Moving Sakhi */}
        <Marker coordinate={{ latitude: 12.9760, longitude: 77.5900 }}>
            <View style={styles.sakhiMarker}><Text style={{fontSize: 24}}>👩</Text></View>
        </Marker>
      </MapView>

      <View style={styles.overlayTop}>
        <GlassCard style={styles.etaCard}>
          <Text style={styles.etaText}>
            Priya arrives in <Text style={{color: COLORS.secondary}}>{eta} mins</Text>
          </Text>
        </GlassCard>
      </View>

      <View style={styles.bottomSheet}>
        <GlassCard style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={styles.avatar}><Text style={{fontSize: 32}}>👩</Text></View>
            <View style={styles.info}>
              <Text style={styles.name}>Priya Sharma</Text>
              <Text style={styles.badge}>⭐ 4.9 (340 jobs) • Sakhi Verified</Text>
            </View>
            <TouchableOpacity style={styles.chatBtn}>
              <Text style={{fontSize: 20}}>💬</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        {/* Action Buttons */}
        <View style={styles.actionRow}>
          <TouchableOpacity 
             style={styles.cancelBtn}
             onPress={() => navigation.navigate('CustomerJobDone')}
          >
            <Text style={styles.cancelText}>Simulate Job Done</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.sosBtn}>
            <LinearGradient
              colors={['#EF4444', '#B91C1C']}
              style={styles.sosGrad}
            >
              <Text style={styles.sosText}>🚨 SOS</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  map: { flex: 1 },
  overlayTop: { position: 'absolute', top: 60, width: '100%', alignItems: 'center' },
  etaCard: { paddingHorizontal: 24, paddingVertical: 14, borderRadius: 100 },
  etaText: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.textMain },
  customerPin: { width: 16, height: 16, borderRadius: 8, backgroundColor: COLORS.primary, borderWidth: 3, borderColor: '#FFF' },
  sakhiMarker: { backgroundColor: 'rgba(236,72,153,0.2)', padding: 8, borderRadius: 30, borderWidth: 2, borderColor: COLORS.secondary },
  bottomSheet: {
    position: 'absolute', bottom: 0, width: '100%',
    padding: SIZES.spacing * 1.5, paddingBottom: 40,
    backgroundColor: COLORS.cardBg,
    borderTopLeftRadius: SIZES.radiusLg,
    borderTopRightRadius: SIZES.radiusLg,
  },
  profileRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: COLORS.primary, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  info: { flex: 1 },
  name: { fontFamily: FONTS.bold, fontSize: 20, color: COLORS.textMain, marginBottom: 4 },
  badge: { fontFamily: FONTS.medium, fontSize: 12, color: COLORS.success },
  chatBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  actionRow: { flexDirection: 'row', marginTop: 24, gap: 16 },
  cancelBtn: { flex: 1, paddingVertical: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 100 },
  cancelText: { fontFamily: FONTS.semiBold, color: COLORS.textSub, fontSize: 16 },
  sosBtn: { flex: 0.5 },
  sosGrad: { paddingVertical: 16, alignItems: 'center', borderRadius: 100 },
  sosText: { fontFamily: FONTS.bold, color: '#FFF', fontSize: 16 },
});

const mapStyleDark = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
];
