import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useIAP } from 'react-native-iap';

/**
 * Minimal reproduction for react-native-iap issue on tvOS
 *
 * Issue: On tvOS, calling useIAP() fails with:
 * "Nitro runtime not installed yet. Ensure react-native-nitro-modules is initialized before calling IAP."
 *
 * This happens because Nitro modules are not ready when the component mounts.
 *
 * Environment:
 * - react-native-tvos: 0.81-stable
 * - react-native-iap: 14.7.7
 * - react-native-nitro-modules: 0.33.7
 * - expo: 54.0.0
 * - Platform: tvOS
 */

function IAPComponent() {
  const [error, setError] = useState<string | null>(null);

  try {
    // This call fails on tvOS with Nitro not ready error
    const { connected, products } = useIAP({
      onPurchaseSuccess: (purchase) => {
        console.log('Purchase success:', purchase);
      },
      onPurchaseError: (error) => {
        console.log('Purchase error:', error);
      },
    });

    return (
      <View style={styles.container}>
        <Text style={styles.title}>react-native-iap tvOS Test</Text>
        <Text style={styles.text}>Platform: {Platform.OS}</Text>
        <Text style={styles.text}>isTV: {Platform.isTV ? 'Yes' : 'No'}</Text>
        <Text style={styles.text}>IAP Connected: {connected ? 'Yes' : 'No'}</Text>
        <Text style={styles.text}>Products: {products?.length ?? 0}</Text>
      </View>
    );
  } catch (e: any) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>react-native-iap tvOS Test</Text>
        <Text style={styles.text}>Platform: {Platform.OS}</Text>
        <Text style={styles.text}>isTV: {Platform.isTV ? 'Yes' : 'No'}</Text>
        <Text style={styles.error}>Error: {e.message}</Text>
      </View>
    );
  }
}

export default function App() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Small delay to show the issue happens even with a slight delay
    const timer = setTimeout(() => setMounted(true), 100);
    return () => clearTimeout(timer);
  }, []);

  if (!mounted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Loading...</Text>
      </View>
    );
  }

  return <IAPComponent />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  text: {
    fontSize: 20,
    color: '#ccc',
    marginBottom: 10,
  },
  error: {
    fontSize: 18,
    color: '#ff4444',
    marginTop: 20,
    textAlign: 'center',
  },
});
