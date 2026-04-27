/**
 * Inline-styles probe screen.
 *
 * Theme tokens pulled into JS via useCSSVariable and applied as inline
 * `style` props (instead of Uniwind classNames). On its own at small
 * scale this pattern doesn't reproduce the appearance-flip bug, but it
 * stays as a comparison surface alongside ListScreen.
 */

import { View, Text, ScrollView } from 'react-native';
import { useCSSVariable } from 'uniwind';

const TOKENS = [
  '--color-background',
  '--color-surface',
  '--color-text-primary',
  '--color-text-secondary',
  '--color-border',
  '--color-primary',
] as const;

export default function InlineScreen(): React.JSX.Element {
  const [bg, surface, foreground, foregroundSecondary, border, primary] =
    useCSSVariable(TOKENS as unknown as string[]) as Array<string | undefined>;

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <ScrollView style={{ flex: 1 }}>
        <View
          style={{
            paddingTop: 80,
            paddingHorizontal: 24,
            paddingBottom: 128,
          }}
        >
          <Text
            style={{
              color: foreground,
              fontSize: 30,
              fontWeight: 'bold',
              marginBottom: 24,
            }}
          >
            Inline-styles probe
          </Text>

          {Array.from({ length: 6 }).map((_, i) => (
            <View
              key={i}
              style={{
                backgroundColor: surface,
                borderColor: border,
                borderWidth: 1,
                borderRadius: 24,
                padding: 20,
                marginBottom: 16,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.12,
                shadowRadius: 12,
                elevation: 3,
              }}
            >
              <Text
                style={{
                  color: foreground,
                  fontSize: 18,
                  fontWeight: '600',
                  marginBottom: 4,
                }}
              >
                Inline-styled card {i + 1}
              </Text>
              <Text style={{ color: foregroundSecondary, fontSize: 14 }}>
                bg + border + text colors driven from useCSSVariable, applied
                as inline style props. Shadow inline as well.
              </Text>
              <View
                style={{
                  marginTop: 12,
                  alignSelf: 'flex-start',
                  backgroundColor: primary,
                  borderRadius: 999,
                  paddingHorizontal: 16,
                  paddingVertical: 6,
                  shadowColor: primary,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.4,
                  shadowRadius: 12,
                }}
              >
                <Text
                  style={{ color: '#ffffff', fontSize: 13, fontWeight: '600' }}
                >
                  Inline pill
                </Text>
              </View>
            </View>
          ))}

          <View
            style={{
              backgroundColor: surface,
              borderColor: border,
              borderWidth: 1,
              borderRadius: 32,
              padding: 24,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 16 },
              shadowOpacity: 0.24,
              shadowRadius: 48,
              elevation: 8,
            }}
          >
            <Text
              style={{
                color: foreground,
                fontSize: 20,
                fontWeight: '700',
                marginBottom: 6,
              }}
            >
              Floating-style card
            </Text>
            <Text style={{ color: foregroundSecondary, fontSize: 14 }}>
              Heavy inline shadow, larger radius.
            </Text>
          </View>

          <View
            style={{
              backgroundColor: surface,
              borderRadius: 32,
              padding: 4,
              marginBottom: 16,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: 0.16,
              shadowRadius: 24,
            }}
          >
            <View
              style={{
                backgroundColor: bg,
                borderColor: border,
                borderWidth: 1,
                borderRadius: 28,
                padding: 20,
              }}
            >
              <Text
                style={{
                  color: foreground,
                  fontSize: 18,
                  fontWeight: '600',
                  marginBottom: 4,
                }}
              >
                Nested inline backgrounds
              </Text>
              <Text style={{ color: foregroundSecondary, fontSize: 14 }}>
                Outer card + inner bg, both inline.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
