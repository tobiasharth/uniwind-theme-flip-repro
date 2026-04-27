/**
 * Animated header overlay + Reanimated worklets + className-based
 * theming + custom @utility shadow utilities. The primary reproduction
 * surface for the iOS Uniwind theme-flip bug under react-navigation.
 *
 * The same screen on the `expo-router-fix-reference` branch (with the
 * navigation library swapped to expo-router and `router.push` instead
 * of `navigation.navigate`) does NOT reproduce the bug.
 */

import { useCallback, useState } from 'react';
import { View, Text, Pressable, RefreshControl } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useAnimatedScrollHandler,
  interpolate,
  Extrapolation,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import { LIST_CARDS, type CardItem } from '../data/fixtures';
import type { StackParamList } from '../navigation/types';

const NAV_BAR_HEIGHT = 44;
const LARGE_TITLE_HEIGHT = 48;
const TAB_BAR_HEIGHT = 68;

type TabKey = 'one' | 'two';

export default function ListScreen(): React.JSX.Element {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<TabKey>('one');
  const [refreshing, setRefreshing] = useState(false);

  const navTop = insets.top + NAV_BAR_HEIGHT;
  const headerHeight = navTop + LARGE_TITLE_HEIGHT + TAB_BAR_HEIGHT;

  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const slidingStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: interpolate(
          scrollY.value,
          [0, LARGE_TITLE_HEIGHT],
          [0, -LARGE_TITLE_HEIGHT],
          Extrapolation.CLAMP,
        ),
      },
    ],
  }));

  const navTitleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [0, LARGE_TITLE_HEIGHT],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  }, []);

  const renderItem = useCallback(
    ({ item }: { item: CardItem }): React.JSX.Element => (
      <Pressable
        onPress={() => navigation.navigate('Detail', { id: item.id })}
        className="mx-4 mb-6 p-5 border bg-surface border-glass-border overflow-hidden shadow-card rounded-[28px]"
      >
        <Text className="text-text-primary text-lg font-semibold mb-1">
          {item.title}
        </Text>
        <Text className="text-text-secondary">{item.body}</Text>
      </Pressable>
    ),
    [navigation],
  );

  return (
    <View className="flex-1 bg-background">
      <Animated.FlatList
        key={activeTab}
        data={LIST_CARDS}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{
          paddingTop: headerHeight + 24,
          paddingBottom: 100,
        }}
        showsVerticalScrollIndicator={false}
        onScroll={scrollHandler}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            progressViewOffset={headerHeight}
          />
        }
      />

      <Animated.View
        className="absolute left-0 right-0 z-10"
        style={[{ top: navTop }, slidingStyle]}
        pointerEvents="box-none"
      >
        <View className="h-12 bg-surface px-6 justify-center">
          <Text className="text-3xl font-bold text-text-primary tracking-tight">
            List
          </Text>
        </View>
        <View className="bg-surface">
          <TabBar activeTab={activeTab} onChange={setActiveTab} />
        </View>
      </Animated.View>

      <View
        className="absolute top-0 left-0 right-0 z-20 justify-end items-center pb-2 bg-surface"
        style={{ height: insets.top + NAV_BAR_HEIGHT, paddingTop: insets.top }}
      >
        <Animated.Text
          style={navTitleStyle}
          className="text-[17px] font-semibold text-text-primary text-center"
        >
          List
        </Animated.Text>
      </View>
    </View>
  );
}

interface TabBarProps {
  activeTab: TabKey;
  onChange: (tab: TabKey) => void;
}

function TabBar({ activeTab, onChange }: TabBarProps): React.JSX.Element {
  return (
    <View className="px-6 py-4 justify-center">
      <View className="flex-row bg-background rounded-full p-1 border border-glass-border self-center w-full max-w-[320px]">
        <TabPill
          label="One"
          isActive={activeTab === 'one'}
          onPress={() => onChange('one')}
        />
        <TabPill
          label="Two"
          isActive={activeTab === 'two'}
          onPress={() => onChange('two')}
        />
      </View>
    </View>
  );
}

interface TabPillProps {
  label: string;
  isActive: boolean;
  onPress: () => void;
}

function TabPill({ label, isActive, onPress }: TabPillProps): React.JSX.Element {
  const scale = useSharedValue(1);
  const bgOpacity = useSharedValue(isActive ? 1 : 0);
  const prevActive = useSharedValue(isActive);

  if (isActive !== prevActive.value) {
    prevActive.value = isActive;
    bgOpacity.value = withTiming(isActive ? 1 : 0, { duration: 200 });
  }

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: bgOpacity.value,
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => {
        scale.value = withTiming(0.96, { duration: 100 });
      }}
      onPressOut={() => {
        scale.value = withTiming(1, { duration: 150 });
      }}
      className="flex-1 items-center justify-center py-2.5 rounded-full overflow-hidden"
    >
      <Animated.View
        className="absolute inset-0 rounded-full bg-surface shadow-pill-bg"
        style={animatedStyle}
      />
      <Text
        className={`text-sm font-bold ${isActive ? 'text-text-primary' : 'text-text-tertiary'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
}
