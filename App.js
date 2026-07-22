import React, {useState} from 'react';
import {View, Text, Pressable, TextInput, Alert} from 'react-native';
import styles from './styles/AppStyles';

function App() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [pass, setPass] = useState('');
  const [phone, setPhone] = useState('');

  const [emailError, setEmailError] = useState('');
  const [nameError, setNameError] = useState('');
  const [passError, setPassError] = useState('');
  const [phoneError, setPhoneError] = useState('');

  const handleLogin = () => {
    let valid = true;

    if (email.trim() === '') {
      setEmailError('Email is required');
      valid = false;
    } else if (!email.includes('@')) {
      setEmailError('Invalid Email');
      valid = false;
    } else {
      setEmailError('');
    }

    if (name.trim() === '') {
      setNameError('Name is required');
      valid = false;
    } else if (name.length < 3) {
      setNameError('Minimum 3 characters required');
      valid = false;
    } else {
      setNameError('');
    }

    if (pass.trim() === '') {
      setPassError('Password is required');
      valid = false;
    } else if (pass.length < 6) {
      setPassError('Password must be at least 6 characters');
      valid = false;
    } else {
      setPassError('');
    }

    if (phone.trim() === '') {
      setPhoneError('Phone number is required');
      valid = false;
    } else if (phone.length !== 11) {
      setPhoneError('Phone must be exactly 11 digits');
      valid = false;
    } else {
      setPhoneError('');
    }

    if (valid) {
      Alert.alert('Success', 'Login Successful');
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Login Form
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your Email"
        placeholderTextColor="grey"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        onFocus={() => console.log('Email Focused')}
        onBlur={() => console.log('Email Blur')}
      />

      {emailError !== '' && (
        <Text style={styles.errorText}>
          {emailError}
        </Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Enter your Name"
        placeholderTextColor="grey"
        value={name}
        onChangeText={setName}
        onFocus={() => console.log('Name Focused')}
        onBlur={() => console.log('Name Blur')}
      />

      {nameError !== '' && (
        <Text style={styles.errorText}>
          {nameError}
        </Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Enter your Password"
        placeholderTextColor="grey"
        value={pass}
        onChangeText={setPass}
        secureTextEntry
        onFocus={() => console.log('Password Focused')}
        onBlur={() => console.log('Password Blur')}
      />

      {passError !== '' && (
        <Text style={styles.errorText}>
          {passError}
        </Text>
      )}

      <TextInput
        style={styles.input}
        placeholder="Enter your Phone Number"
        placeholderTextColor="grey"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={11}
        onFocus={() => console.log('Phone Focused')}
        onBlur={() => console.log('Phone Blur')}
      />

      {phoneError !== '' && (
        <Text style={styles.errorText}>
          {phoneError}
        </Text>
      )}

      <Pressable
        style={styles.loginButton}
        onPress={handleLogin}>

        <Text style={styles.buttonText}>
          Login
        </Text>

      </Pressable>

    </View>
  );
}

export default App;