import { StyleSheet, Text, View } from 'react-native'
import React ,{ useContext } from 'react'
import { myContext, emailContext } from './FileA'

export default function FileB() {
const name = useContext(myContext);
const email = useContext(emailContext);
  return (
    <View style={{marginTop:50}}>
      <Text>FileB</Text>
       <Text>{name +' '+ email}</Text>
    </View>
  )
}

