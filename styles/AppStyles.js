import {StyleSheet} from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
    alignItems: 'center',
    paddingTop: 50,
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#222',
  },

  input: {
    width: '90%',
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#0ad918',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginTop: 15,
  },

  errorText: {
    width: '90%',
    color: 'red',
    fontSize: 14,
    marginTop: 5,
  },

  loginButton: {
    width: '90%',
    backgroundColor: 'green',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 25,
    elevation: 5, // Android Shadow
  },

  buttonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
  },

});

export default styles;