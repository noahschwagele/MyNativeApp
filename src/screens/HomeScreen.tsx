import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Button, Text } from '../components/common/';
import { useTheme } from '../utils/ThemeContext';

const HomeScreen = ({ navigation }: any) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={{ color: theme.text }}>Welcome to Home Screen</Text>
      <Button 
        title="Go to Settings" 
        onPress={() => navigation.navigate('Settings')} 
        style={{ marginTop: 20 }}
      />
      <Button 
        title="Toggle Theme" 
        onPress={toggleTheme} 
        style={{ marginTop: 10, backgroundColor: theme.secondary }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;