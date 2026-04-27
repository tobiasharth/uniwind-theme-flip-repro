import { View, Text, Pressable, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { FEED_ITEMS } from '../../data/fixtures';

export default function FeedScreen(): React.JSX.Element {
  const router = useRouter();
  return (
    <View className="flex-1 bg-background">
      <ScrollView className="flex-1">
        <View className="pt-20 px-6 pb-32">
          <Text className="text-3xl font-bold text-text-primary mb-6">
            Feed
          </Text>
          {FEED_ITEMS.map((item) => (
            <Pressable
              key={item.id}
              onPress={() => router.push(`/detail/${item.id}`)}
              className="bg-surface border border-border rounded-3xl p-5 mb-4"
            >
              <Text className="text-text-primary text-lg font-semibold mb-1">
                {item.title}
              </Text>
              <Text className="text-text-secondary">{item.body}</Text>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
