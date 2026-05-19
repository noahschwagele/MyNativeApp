import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, Button } from '../components/common';
import { useTheme } from '../utils/ThemeContext';

const SettingsScreen = ({ navigation }: any) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={{ color: theme.text }}>Settings Screen</Text>
      <Button 
        title="Go Back Home" 
        onPress={() => navigation.goBack()} 
        style={{ marginTop: 20 }}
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

export default SettingsScreen;