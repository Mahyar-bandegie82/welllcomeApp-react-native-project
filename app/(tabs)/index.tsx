import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import React, { useState } from 'react';

const inputProps = {
  placeholder: 'Type here',
  placeholderTextColor: 'blue',
};

const App = () => {
  const [name, setName] = useState('');

  const handlePress = () => {
    alert(`Welcome to our app ${name}`);
  };

  return (
    <View style={app_styles.container}>
      <Text style={app_styles.text}>WELCOME APP</Text>
      <TextInput
        style={app_styles.input}
        {...inputProps}
        value={name}
        onChangeText={setName}
      />
      <TouchableOpacity style={app_styles.button} onPress={handlePress}>
        <Text style={app_styles.buttonText}>Click Me</Text>
      </TouchableOpacity>
    </View>
  );
};

export default App;

const app_styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    padding: 20,
  },
  text: {
    color: 'blue',
    fontSize: 42,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 100,
  },
  input: {
    borderWidth: 1,
    borderColor: 'blue',
    color: 'blue',
    padding: 10,
    marginTop: 50,
    marginBottom: 50,
    borderRadius: 5,
  },
  button: {
    borderWidth: 1,
    borderColor: 'blue',
    backgroundColor: 'transparent',
    padding: 10,
    borderRadius: 5,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: 'blue',
    fontSize: 16,
  },
});
