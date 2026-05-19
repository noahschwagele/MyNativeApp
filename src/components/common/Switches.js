import React from 'react';
import { Switch, Platform, StyleSheet } from 'react-native';

const CustomSwitch = ({ value, onValueChange, style, trackColor, thumbColor }) => {
  return (
    <Switch
      trackColor={trackColor || { false: '#767577', true: '#81b0ff' }}
      thumbColor={thumbColor || (Platform.OS === 'android' ? '#f5dd4b' : '#f4f3f4')}
      ios_backgroundColor="#3e3e3e"
      onValueChange={onValueChange}
      value={value}
      style={style}
    />
  );
};

export default CustomSwitch;