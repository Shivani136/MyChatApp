import {StyleSheet, Text, View} from 'react-native';
import React, {createContext} from 'react';
export const myContext = createContext();
export const emailContext = createContext();

export default function FileA() {
  return (
    <myContext.Provider value={'Shivani'}>
    <emailContext.Provider value={'shivani@gmail.com'}>
    <View>
    <Text>FileA</Text>
    </View>
    </emailContext.Provider>
   </myContext.Provider>
   );
}

const styles = StyleSheet.create({});
