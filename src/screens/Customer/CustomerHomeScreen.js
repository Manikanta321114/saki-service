import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import MapView, { Marker, PROVIDER_DEFAULT } from 'react-native-maps';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { useSharedValue, useAnimatedStyle, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import { COLORS, SIZES, FONTS } from '../../theme';
import SkeletonLoader from '../../components/SkeletonLoader';
import GradientButton from '../../components/GradientButton';

const { width } = Dimensions.get('window');

const SERVICES = [
  { id: 'cook', icon: '🍳', name: 'Cook' },
  { id: 'clean', icon: '🧹', name: 'Clean' },
  { id: 'laundry', icon: '👕', name: 'Laundry' },
  { id: 'dishes', icon: '🍽️', name: 'Dishes' },
];

export default function CustomerHomeScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [selectedService, setSelectedService] = useState('cook');
  
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.8);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => setLoading(false), 2000);
    
    pulseScale.value = withRepeat(
      withTiming(2.5, { duration: 1500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
    pulseOpacity.value = withRepeat(
      withTiming(0, { duration: 1500, easing: Easing.out(Easing.ease) }),
      -1,
      false
    );
  }, []);

  const animatedPulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  return (
    <View style={styles.container}>
      {loading ? (
        <View style={styles.mapSkeleton}>
          <SkeletonLoader width="100%" height="70%" />
        </View>
      ) : (
        <MapView
          provider={PROVIDER_DEFAULT}
          style={styles.map}
          initialRegion={{
            latitude: 12.9716,
            longitude: 77.5946,
            latitudeDelta: 0.05,
            longitudeDelta: 0.05,
          }}
          userInterfaceStyle="dark"
          customMapStyle={mapStyleDark}
        >
          {/* Mock Sakhi Pins */}
          <Marker coordinate={{ latitude: 12.9750, longitude: 77.5900 }}>
             <View style={styles.markerContainer}><Text style={{fontSize: 20}}>👩</Text></View>
          </Marker>
          <Marker coordinate={{ latitude: 12.9680, longitude: 77.6000 }}>
             <View style={styles.markerContainer}><Text style={{fontSize: 20}}>👩</Text></View>
          </Marker>
        </MapView>
      )}

      {/* Bottom Sheet UI */}
      <View style={styles.bottomSheet}>
        {loading ? (
          <View style={{ padding: 20 }}>
             <SkeletonLoader width="60%" height={24} style={{ marginBottom: 16 }} />
             <View style={{ flexDirection: 'row', gap: 10, marginBottom: 20 }}>
               <SkeletonLoader width={80} height={40} borderRadius={20} />
               <SkeletonLoader width={80} height={40} borderRadius={20} />
               <SkeletonLoader width={80} height={40} borderRadius={20} />
             </View>
             <SkeletonLoader width="100%" height={56} borderRadius={100} />
          </View>
        ) : (
          <>
            <View style={styles.etaHeader}>
              <View style={styles.liveIndicator}>
                <View style={styles.liveDot} />
                <Animated.View style={[styles.liveDotRing, animatedPulseStyle]} />
              </View>
              <Text style={styles.etaText}>Nearest Sakhi: <Text style={styles.etaHighlight}>8 mins</Text></Text>
            </View>

            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.servicesScroll}>
              {SERVICES.map((s) => (
                <TouchableOpacity 
                  key={s.id} 
                  activeOpacity={0.7}
                  onPress={() => setSelectedService(s.id)}
                  style={[styles.serviceChip, selectedService === s.id && styles.serviceChipActive]}
                >
                  <Text style={styles.serviceIcon}>{s.icon}</Text>
                  <Text style={[styles.serviceName, selectedService === s.id && styles.serviceNameActive]}>{s.name}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.btnContainer}>
              <GradientButton 
                title="Book Now" 
                onPress={() => navigation.navigate('CustomerBooking')} 
              />
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  mapSkeleton: { flex: 1, justifyContent: 'flex-start' },
  map: { flex: 1 },
  markerContainer: {
    backgroundColor: COLORS.cardBorder,
    padding: 6,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  bottomSheet: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    backgroundColor: COLORS.cardBg,
    borderTopLeftRadius: SIZES.radiusLg,
    borderTopRightRadius: SIZES.radiusLg,
    paddingTop: 24,
    paddingBottom: 40,
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backdropFilter: 'blur(20px)', // Expo doesn't support backdropFilter directly without BlurView, but visually we use cardBg
  },
  etaHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.spacing * 1.5,
    marginBottom: 20,
  },
  liveIndicator: {
    width: 12,
    height: 12,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  liveDot: {
    width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success, zIndex: 2
  },
  liveDotRing: {
    position: 'absolute', width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.success, zIndex: 1
  },
  etaText: {
    fontFamily: FONTS.semiBold, fontSize: 20, color: COLORS.textMain,
  },
  etaHighlight: {
    color: COLORS.secondary,
  },
  servicesScroll: {
    paddingHorizontal: SIZES.spacing,
    marginBottom: 24,
    maxHeight: 50,
  },
  serviceChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 100,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  serviceChipActive: {
    backgroundColor: 'rgba(236, 72, 153, 0.15)',
    borderColor: COLORS.secondary,
  },
  serviceIcon: { fontSize: 18, marginRight: 8 },
  serviceName: { fontFamily: FONTS.medium, fontSize: 14, color: COLORS.textSub },
  serviceNameActive: { color: COLORS.secondary, fontFamily: FONTS.bold },
  btnContainer: { paddingHorizontal: SIZES.spacing * 1.5 },
});

// A standard dark map theme array (truncated for brevity)
const mapStyleDark = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  // ... can expand for full dark map
];
