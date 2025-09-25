import {StyleSheet, Text, View, TouchableOpacity, Alert} from 'react-native';
import React from 'react';
import updatedComponent from '../screens/HocComponent';
function Button1({width, height, color, name, clickme}) {
  return (
    <TouchableOpacity
      style={{
        width: width,
        height: height,
        backgroundColor: color,
        justifyContent: 'center',
        alignItems: 'center',
      }}
      onPress={() => {
        clickme();
      }}>
      <Text>{name}</Text>
    </TouchableOpacity>
  );
}

export default updatedComponent(Button1);
