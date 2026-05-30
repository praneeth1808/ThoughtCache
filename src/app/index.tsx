import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.card}>
        <Text style={styles.kicker}>ThoughtCache</Text>
        <Text style={styles.title}>Hello world.</Text>
        <Text style={styles.body}>
          This is the first shared screen between local, Codex, and GitHub.
        </Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Save a thought</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#f4f7fb',
    paddingHorizontal: 24,
  },
  card: {
    gap: 18,
    borderRadius: 28,
    backgroundColor: '#ffffff',
    paddingHorizontal: 24,
    paddingVertical: 32,
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 18 },
    shadowOpacity: 0.14,
    shadowRadius: 28,
    elevation: 6,
  },
  kicker: {
    color: '#0f766e',
    fontSize: 13,
    fontWeight: '800',
    letterSpacing: 0,
    textTransform: 'uppercase',
  },
  title: {
    color: '#111827',
    fontSize: 52,
    fontWeight: '800',
    letterSpacing: 0,
    lineHeight: 56,
  },
  body: {
    color: '#4b5563',
    fontSize: 17,
    lineHeight: 26,
  },
  button: {
    alignItems: 'center',
    borderRadius: 999,
    backgroundColor: '#1769aa',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '700',
  },
});
