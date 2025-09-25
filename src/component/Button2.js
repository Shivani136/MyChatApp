import {Text, View} from 'react-native';
import React from 'react';
import updatedComponent from '../screens/HocComponent';

function Button2({width, height, color, name}) {
  return (
    <View
      style={{
        width: width,
        height: height,
        backgroundColor: color,
        justifyContent: 'center',
        alignItems: 'center',
      }}>
      <Text>{name}</Text>
    </View>
  );
}

export default updatedComponent(Button2);
