import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

export default function LoginGlobal({ navigation }) {
  return (
    <View style={GlobalStyles.container}>
      <Text style={GlobalStyles.title}>Global Styled Login</Text>
      <TextInput placeholder="Username" style={GlobalStyles.input} />
      <TextInput placeholder="Password" secureTextEntry style={GlobalStyles.input} />
      <TouchableOpacity style={GlobalStyles.button}>
        <Text style={GlobalStyles.buttonText}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('LoginInline')}>
      </TouchableOpacity>
    </View>
  );
}
