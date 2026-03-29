import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import { useFonts } from 'expo-font';
import { 
  Poppins_400Regular, 
  Poppins_500Medium, 
  Poppins_600SemiBold, 
  Poppins_700Bold 
} from '@expo-google-fonts/poppins';

// Screens
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import CustomerHomeScreen from './src/screens/Customer/CustomerHomeScreen';
import CustomerBookingScreen from './src/screens/Customer/CustomerBookingScreen';
import CustomerLiveTrackingScreen from './src/screens/Customer/CustomerLiveTrackingScreen';
import CustomerJobDoneScreen from './src/screens/Customer/CustomerJobDoneScreen';

import WorkerHomeScreen from './src/screens/Worker/WorkerHomeScreen';
import WorkerJobAlertScreen from './src/screens/Worker/WorkerJobAlertScreen';
import WorkerNavigationScreen from './src/screens/Worker/WorkerNavigationScreen';

const Stack = createStackNavigator();

export default function App() {
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
  });

  if (!fontsLoaded) {
    return null; // Or a simple view while fonts load
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS, // Premium slide transition
          cardStyle: { backgroundColor: '#0F0A1E' }, // Prevents white flash
        }}
        initialRouteName="RoleSelection"
      >
        <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
        
        {/* Customer Flow */}
        <Stack.Screen name="CustomerHome" component={CustomerHomeScreen} />
        <Stack.Screen name="CustomerBooking" component={CustomerBookingScreen} />
        <Stack.Screen name="CustomerLiveTracking" component={CustomerLiveTrackingScreen} />
        <Stack.Screen name="CustomerJobDone" component={CustomerJobDoneScreen} />

        {/* Worker Flow */}
        <Stack.Screen name="WorkerHome" component={WorkerHomeScreen} />
        <Stack.Screen 
          name="WorkerJobAlert" 
          component={WorkerJobAlertScreen} 
          options={{ presentation: 'transparentModal', cardStyleInterpolator: CardStyleInterpolators.forFadeFromBottomAndroid }}
        />
        <Stack.Screen name="WorkerNavigation" component={WorkerNavigationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
