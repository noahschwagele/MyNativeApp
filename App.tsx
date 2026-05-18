/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  
} from 'react-native-safe-area-context';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>

      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {

  return (
    <View style={styles.container}>
      <Text style={styles.textStyle}>Hello World</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#132',
    alignContent: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    flex: 1,
  },
  textStyle: {
    color: 'white',
    fontWeight: 900,
    fontSize: 28
  }
});

export default App;
