/**
 * react-navigation variant of the Uniwind theme-flip repro.
 *
 * Reproduces the bug: an OS appearance flip while navigating between
 * tabs and pushing into Detail leaves some `bg-*` views stuck on the
 * previous theme until touched. Companion branch
 * `expo-router-fix-reference` is byte-identical at the screen content
 * level but uses expo-router and does NOT reproduce the bug.
 *
 * Freeze toggle:
 *   `react-native-screens` exposes `enableFreeze()`, which controls
 *   whether off-screen native screens are frozen. Uniwind issue #466
 *   was specifically about frozen screens missing theme updates and
 *   was fixed in uniwind-pro 1.0.0-rc.7. This repro disables freeze
 *   globally AND sets `freezeOnBlur: false` on both the stack and tab
 *   navigators, so any reproduction here is independent of the #466
 *   freeze path.
 */

import 'react-native-reanimated';
import './global.css';

import { enableFreeze } from 'react-native-screens';
enableFreeze(false);

import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import FeedScreen from './screens/FeedScreen';
import ListScreen from './screens/ListScreen';
import InlineScreen from './screens/InlineScreen';
import DetailScreen from './screens/DetailScreen';
import type { TabParamList, StackParamList } from './navigation/types';

const Tab = createBottomTabNavigator<TabParamList>();
const Stack = createNativeStackNavigator<StackParamList>();

function MainTabs(): React.JSX.Element {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false, freezeOnBlur: false }}>
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="List" component={ListScreen} />
      <Tab.Screen name="Inline" component={InlineScreen} />
    </Tab.Navigator>
  );
}

export default function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <NavigationContainer>
          <Stack.Navigator
            screenOptions={{ headerShown: false, freezeOnBlur: false }}
          >
            <Stack.Screen name="MainTabs" component={MainTabs} />
            <Stack.Screen name="Detail" component={DetailScreen} />
          </Stack.Navigator>
          <StatusBar style="auto" />
        </NavigationContainer>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
