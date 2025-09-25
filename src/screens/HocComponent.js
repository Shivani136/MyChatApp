import {StyleSheet, Text, View} from 'react-native';
import React, {Component} from 'react';

export default function HocComponent(OriginalComponent) {
  class NewComponent extends Component {
    Clickme() {
      alert('Hello');
    }

    render() {
      return (
        <OriginalComponent
          height={50}
          width={200}
          color={'orange'}
          name={'Hoc Btn'}
          Clickme={this.Clickme}
        />
      );
    }
  }

  return NewComponent;
}

const styles = StyleSheet.create({});
