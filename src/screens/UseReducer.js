import {Text, TouchableOpacity, View} from 'react-native';
import React, {useState, useReducer} from 'react';

const reducer = (state, action) => {
  switch (action.type) {
    case 'INCREASE': {
      return state + 1;
    }
    case 'DECREASE': {
      return state - 1;
    }
    default:
      return state;
  }
};
export default function UseReducer() {
  const [counter, dispatch] = useReducer(reducer, 0);
  return (
    <View>
      <Text>{counter}</Text>
      <TouchableOpacity
        onPress={() => {
          dispatch({type: 'INCREASE'});
        }}>
        <Text>INCREASE</Text>
      </TouchableOpacity>
         <TouchableOpacity
        onPress={() => {
          dispatch({type: 'DECREASE'});
        }}>
        <Text>DECREASE</Text>
      </TouchableOpacity>
    </View>
  );
};


