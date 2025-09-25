import React, {Component} from 'react';
import {Text, StyleSheet, View} from 'react-native';

export default class ClassComponent extends Component {
  constructor(props) {
    super(props);
    console.log('constructor'); // first run this 1
    this.state = {
      count: 0,
    };
  }
  componentDidMount() {
    console.log('componentDidMount'); //3rs run this
  }

  componentDidUpdate() {
    console.log('componentDidUpdate'); //in case if state is re-render or state is changed or any value is updated so this will work
  }

  render() {
    console.log('render'); //2nd run this
    return (
      <View>
        <Text> Count </Text>
        <Text
          onPress={() => {
            this.setState({count: this.state.count + 1});
          }}>
          {''}Count{'' + this.state.count}{' '}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({});
