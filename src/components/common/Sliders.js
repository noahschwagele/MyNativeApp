import React from 'react';
import Slider from '@react-native-community/slider'; // You might need to install this library: npm install @react-native-community/slider
import { StyleSheet } from 'react-native';

const CustomSlider = ({ value, onValueChange, minimumValue, maximumValue, step, style, ...props }) => {
  return (
    <Slider
      style={[styles.slider, style]}
      minimumValue={minimumValue || 0}
      maximumValue={maximumValue || 1}
      step={step || 0}
      value={value}
      onValueChange={onValueChange}
      {...props}
    />
  );
};

const styles = StyleSheet.create({
  slider: {
    width: '100%',
    height: 40,
  },
});

export default CustomSlider;