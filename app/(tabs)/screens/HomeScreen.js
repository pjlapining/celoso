import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image
} from 'react-native';

export default function HomeScreen() {
  const [name, setName] = useState('');

  const handleContact = () => {
    Alert.alert("Contact", "Message sent successfully!");
  };

  const handleHire = () => {
    Alert.alert("Hire Me", "Thank you! I am open for opportunities.");
  };

  const handlePortfolio = () => {
    Alert.alert("Portfolio", "Opening portfolio projects...");
  };

  return (
    <ScrollView style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://via.placeholder.com/100' }}
          style={styles.profileImage}
        />
        <Text style={styles.name}>PJ Lapining</Text>
        <Text style={styles.subtitle}>Aspiring Mobile Developer</Text>
      </View>

      {/* ABOUT */}
      <View style={styles.section}>
        <Text style={styles.title}>About Me</Text>
        <Text style={styles.text}>
          I am an IT student passionate about developing mobile and web applications.
          I enjoy learning new technologies and solving real-world problems through coding.
        </Text>
      </View>

      {/* SKILLS */}
      <View style={styles.section}>
        <Text style={styles.title}>Skills</Text>
        <Text style={styles.text}>• Java</Text>
        <Text style={styles.text}>• React Native</Text>
        <Text style={styles.text}>• HTML & CSS</Text>
        <Text style={styles.text}>• MySQL Database</Text>
      </View>

      {/* PORTFOLIO */}
      <View style={styles.section}>
        <Text style={styles.title}>Projects</Text>
        <Text style={styles.text}>• OJT Timesheet Monitoring System</Text>
        <Text style={styles.text}>• BloodLink Web Registry</Text>
      </View>

      {/* INPUT */}
      <View style={styles.section}>
        <Text style={styles.title}>Send a Message</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />
      </View>

      {/* BUTTONS */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleContact}>
          <Text style={styles.buttonText}>Contact Me</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonSecondary} onPress={handleHire}>
          <Text style={styles.buttonText}>Hire Me</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonThird} onPress={handlePortfolio}>
          <Text style={styles.buttonText}>View Portfolio</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },

  header: {
    backgroundColor: '#4CAF50',
    padding: 30,
    alignItems: 'center',
  },

  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },

  name: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },

  subtitle: {
    fontSize: 14,
    color: '#e0e0e0',
  },

  section: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 10,
    borderRadius: 10,
    elevation: 3,
  },

  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  text: {
    fontSize: 14,
    marginBottom: 5,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginTop: 10,
  },

  buttonContainer: {
    padding: 15,
  },

  button: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },

  buttonSecondary: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    alignItems: 'center',
  },

  buttonThird: {
    backgroundColor: '#FF9800',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});