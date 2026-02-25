import * as WebBrowser from 'expo-web-browser';
import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';

/**
 * OAuth redirect target. When the user is sent here after signing in with Google,
 * this completes the auth session (e.g. closes the popup on web) so the
 * startSSOFlow promise in sign-in can resolve.
 */
export default function SSOCallbackScreen() {
  useEffect(() => {
    WebBrowser.maybeCompleteAuthSession();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Completing sign in…</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
  },
});
