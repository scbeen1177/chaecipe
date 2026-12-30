import { StyleSheet, Text, View } from 'react-native';

type Props = { title: string; description: string };

export function EmptyScreen({ title, description }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f7f2', alignItems: 'center', justifyContent: 'center', padding: 28, gap: 12 },
  title: { fontSize: 25, fontWeight: '700', color: '#263f32', textAlign: 'center' },
  description: { fontSize: 16, lineHeight: 25, color: '#586359', textAlign: 'center' },
});
