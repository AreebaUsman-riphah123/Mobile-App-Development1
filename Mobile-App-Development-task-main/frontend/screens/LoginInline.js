import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export default function LoginInline({ navigation }) {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#ffe4e1'
    }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Inline Styled Login</Text>
      <TextInput placeholder="Username" style={{
        width: '80%',
        borderWidth: 1,
        borderColor: '#333',
        marginBottom: 10,
        padding: 10,
        borderRadius: 8
      }} />
      <TextInput placeholder="Password" secureTextEntry style={{
        width: '80%',
        borderWidth: 1,
        borderColor: '#333',
        marginBottom: 10,
        padding: 10,
        borderRadius: 8
      }} />
      <TouchableOpacity style={{
        backgroundColor: '#333',
        padding: 12,
        borderRadius: 8,
        width: '80%',
        alignItems: 'center'
      }}>
        <Text style={{ color: '#fff' }}>Login</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('LoginInternal')}>
        <Text style={{ marginTop: 15, color: 'blue' }}>Go to Internal Styled Login</Text>
      </TouchableOpacity>
    </View>
  );
}
