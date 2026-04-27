import { View, Text, Pressable, ScrollView } from 'react-native';
import { useNavigation, type NavigationProp } from '@react-navigation/native';
import type { StackParamList } from '../navigation/types';

export default function DetailScreen(): React.JSX.Element {
  const navigation = useNavigation<NavigationProp<StackParamList>>();
  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1">
        <View className="pt-20 px-6 pb-32">
          <Text className="text-3xl font-bold text-text-primary mb-6">
            Detail
          </Text>
          <View className="bg-surface border border-border rounded-3xl p-5 mb-4">
            <Text className="text-text-primary text-lg font-semibold mb-2">
              Detail card
            </Text>
            <Text className="text-text-secondary mb-4">
              Stay here, flip iOS appearance, tap Back. Then switch tabs /
              re-flip / re-push.
            </Text>
            <Pressable
              onPress={() => navigation.goBack()}
              className="bg-primary rounded-2xl py-3 px-5 self-start"
            >
              <Text className="text-white font-semibold">Back</Text>
            </Pressable>
          </View>
          {Array.from({ length: 5 }).map((_, i) => (
            <View
              key={i}
              className="bg-surface border border-border rounded-3xl p-5 mb-4"
            >
              <Text className="text-text-primary text-lg font-semibold">
                Section {i + 1}
              </Text>
              <Text className="text-text-secondary mt-2">More content</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
