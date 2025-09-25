import * as React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Home from '../screens/Home';
import Welcome from '../screens/Welcome';
import ChatScreen from '../screens/ChatScreen';
import AddTask from '../screens/AddTask';
import FileA from '../screens/ContextApi/FileA';
import FileB from '../screens/ContextApi/FileB';
import ClassComponent from '../screens/ClassComponent';
import HocComponent from '../screens/HocComponent';
import PureComponent from '../screens/PureComponent';
import UseReducer from '../screens/UseReducer';
import RecordVideo from '../screens/RecordVideo';
// import TabNavigator from './TabNavigator';

const Stack = createNativeStackNavigator();

function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="RecordVideo">
        <Stack.Screen name="Home" component={Home} options={{title: 'Overview'}} />
        <Stack.Screen name="Welcome" component={Welcome} options={{title: 'Welcome Page'}} />
        <Stack.Screen name="ChatScreen" component={ChatScreen} options={{headerShown: false}} />
        <Stack.Screen name="AddTask" component={AddTask} options={{headerShown: false}} />
        <Stack.Screen name="FileA" component={FileA} options={{headerShown: false}} /> 
        <Stack.Screen name="FileB" component={FileB} options={{headerShown: false}} />
        <Stack.Screen name="ClassComponent" component={ClassComponent} options={{headerShown: false}} />
        <Stack.Screen name="HocComponent" component={HocComponent} options={{headerShown: false}} />
        <Stack.Screen name="PureComponent" component={PureComponent} options={{ headerShown: false}} />
        <Stack.Screen name="UseReducer" component={UseReducer} options={{headerShown: false}} />
        <Stack.Screen name="RecordVideo" component={RecordVideo} options={{headerShown: false}} />
        {/* <Stack.Screen name="TabNavigator" component={TabNavigator} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigator;
