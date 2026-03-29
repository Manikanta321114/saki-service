import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_DEFAULT } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, SIZES, FONTS } from '../../theme';
import GlassCard from '../../components/GlassCard';

const { width } = Dimensions.get('window');

export default function WorkerNavigationScreen({ navigation }) {
  // Mock Route from Sakhi to Customer
  const route = [
    { latitude: 12.9716, longitude: 77.5946 },
    { latitude: 12.9730, longitude: 77.5920 },
    { latitude: 12.9740, longitude: 77.5910 },
    { latitude: 12.9760, longitude: 77.5900 },
  ];

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_DEFAULT}
        style={styles.map}
        initialRegion={{
          latitude: 12.9738,
          longitude: 77.5923,
          latitudeDelta: 0.015,
          longitudeDelta: 0.015,
        }}
        userInterfaceStyle="dark"
        customMapStyle={mapStyleDark}
      >
        <Polyline coordinates={route} strokeWidth={4} strokeColor={COLORS.secondary} />
        <Marker coordinate={route[0]}>
            <View style={styles.sakhiMarker}><Text style={{fontSize: 20}}>👩</Text></View>
        </Marker>
        <Marker coordinate={route[3]}>
            <View style={styles.customerPin} />
        </Marker>
      </MapView>

      <View style={styles.topBanner}>
        <GlassCard style={styles.directionCard}>
          <Text style={styles.dirIcon}>⬆️</Text>
          <View>
            <Text style={styles.dirText}>Head North on 80ft Road</Text>
            <Text style={styles.dirSub}>1.2 km • 8 mins</Text>
          </View>
        </GlassCard>
      </View>

      <View style={styles.bottomSheet}>
        <Text style={styles.label}>Customer Details</Text>
        <GlassCard style={styles.cCard}>
          <View style={styles.cRow}>
            <View style={styles.cAvatar}><Text style={{fontSize: 24}}>👤</Text></View>
            <View style={styles.cInfo}>
              <Text style={styles.cName}>Anjali K. (Cooking)</Text>
              <Text style={styles.cAddress}>Prestige Shantiniketan, Tower B, Flat 402</Text>
            </View>
            <TouchableOpacity style={styles.callBtn}>
              <Text style={{fontSize: 20}}>📞</Text>
            </TouchableOpacity>
          </View>
        </GlassCard>

        <TouchableOpacity 
          style={styles.arriveBtn} 
          activeOpacity={0.8}
          onPress={() => navigation.navigate('WorkerHome')} // Mocks completion
        >
          <LinearGradient colors={[COLORS.primary, COLORS.secondary]} style={styles.arriveGrad}>
            <Text style={styles.arriveText}>I've Arrived</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  map: { flex: 1 },
  sakhiMarker: { backgroundColor: COLORS.primary, padding: 6, borderRadius: 20, borderWidth: 2, borderColor: '#FFF' },
  customerPin: { width: 16, height: 16, borderRadius: 8, backgroundColor: COLORS.secondary, borderWidth: 3, borderColor: '#FFF' },
  topBanner: { position: 'absolute', top: 60, width: '100%', paddingHorizontal: SIZES.spacing * 1.5 },
  directionCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(15,10,30,0.9)', paddingVertical: 16 },
  dirIcon: { fontSize: 32, marginRight: 16 },
  dirText: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.textMain },
  dirSub: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.secondary },
  bottomSheet: {
    position: 'absolute', bottom: 0, width: '100%',
    backgroundColor: COLORS.cardBg,
    padding: SIZES.spacing * 1.5,
    paddingBottom: 40,
    borderTopLeftRadius: SIZES.radiusLg,
    borderTopRightRadius: SIZES.radiusLg,
  },
  label: { fontFamily: FONTS.bold, fontSize: 18, color: COLORS.textMain, marginBottom: 16 },
  cCard: { marginBottom: 24, paddingVertical: 16 },
  cRow: { flexDirection: 'row', alignItems: 'center' },
  cAvatar: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  cInfo: { flex: 1 },
  cName: { fontFamily: FONTS.bold, fontSize: 16, color: COLORS.textMain, marginBottom: 4 },
  cAddress: { fontFamily: FONTS.regular, fontSize: 13, color: COLORS.textSub },
  callBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: 'rgba(34, 197, 94, 0.2)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: COLORS.success },
  arriveGrad: { paddingVertical: 18, borderRadius: 100, alignItems: 'center' },
  arriveText: { fontFamily: FONTS.bold, fontSize: 18, color: '#FFF' }
});

const mapStyleDark = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
];
