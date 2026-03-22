import { Pressable, Text, View } from 'react-native';

const platforms = ['Netflix', 'Max', 'Hulu', 'ParamountPlus'] as const;

export function PlatformPicker({ value, onChange }: { value: string[]; onChange: (next: string[]) => void }) {
  const toggle = (platform: string) => {
    if (value.includes(platform)) {
      onChange(value.filter((item) => item !== platform));
    } else {
      onChange([...value, platform]);
    }
  };

  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={{ color: '#e5e7eb', marginBottom: 8, fontWeight: '600' }}>Platforms</Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {platforms.map((platform) => {
          const active = value.includes(platform);
          return (
            <Pressable
              key={platform}
              onPress={() => toggle(platform)}
              style={{
                paddingHorizontal: 12,
                paddingVertical: 10,
                borderRadius: 999,
                borderWidth: 1,
                borderColor: active ? '#22c55e' : '#374151',
                backgroundColor: active ? '#14532d' : '#111827',
              }}
            >
              <Text style={{ color: '#fff' }}>{platform === 'ParamountPlus' ? 'Paramount+' : platform}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}
