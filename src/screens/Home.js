import { StyleSheet, Text, View } from 'react-native'
import React ,{ useState,useEffect} from 'react';
import Icon from 'react-native-vector-icons/MaterialIcons';

export default function Home() {
  const [name, setName] = useState('');
  return (
    <View>
      <Text>Home</Text>
      <Icon name="star" size={50} color='#FF0000'/>
      <Icon name='alarm' size={40} color="#000000" />
      <Icon name="telephone" size={80} color="#23F346"/>
      <Icon name="settings" size={80} color="#23F346"/>
    </View>
  )
}

const styles = StyleSheet.create({})

//
// https://fonts.google.com/icons?selected=Material+Symbols+Outlined:close:FILL@0;wght@400;GRAD@0;opsz@24&icon.size=24&icon.color=%231f1f1f&icon.platform=android