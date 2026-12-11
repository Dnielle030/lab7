// Laboratory 7: React Native (Expo) Input and Interaction Components
// Name:    PERADILLA, DANNIELLE MIGUEL L.
// Section: BSIT 3-6

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Pressable,
  Switch,
  Alert,
  FlatList,
  StatusBar,
  StyleSheet,
} from "react-native";
// SafeAreaView comes from react-native-safe-area-context (not react-native)
import { SafeAreaView } from "react-native-safe-area-context";

// Step 7: hardcoded array of five favorite foods (change these to your own)
const foods = [
  { id: "1", name: "Adobo" },
  { id: "2", name: "Sinigang" },
  { id: "3", name: "Lechon" },
  { id: "4", name: "Halo-halo" },
  { id: "5", name: "Pancit" },
];

export default function App() {
  // Step 1 and 2: state for the TextInputs
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  // Step 3: state for the counter
  const [count, setCount] = useState(0);
  // Step 5: state for dark mode
  const [darkMode, setDarkMode] = useState(false);

  // Colors change depending on dark mode
  const theme = darkMode
    ? { bg: "#111111", text: "#f1f1f1", card: "#222222", border: "#555555" }
    : { bg: "#ffffff", text: "#222222", card: "#f1f1f1", border: "#aaaaaa" };

  // Step 6: Alert with a title, a message, and an OK button
  const showAlert = () => {
    Alert.alert("Hello!", "You pressed the alert button.", [{ text: "OK" }]);
  };

  // Everything except the list goes in ListHeaderComponent so the whole
  // screen scrolls as one FlatList (no FlatList inside a ScrollView).
  const header = (
    <View>
      <Text style={[styles.title, { color: theme.text }]}>Input Lab</Text>

      {/* Step 1: TextInput controlled by useState, onChangeText gives the string */}
      <Text style={[styles.label, { color: theme.text }]}>Your name</Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        value={name}
        onChangeText={setName}
        placeholder="e.g. Juan"
        placeholderTextColor="#888888"
      />
      <Text style={[styles.greeting, { color: theme.text }]}>
        Hello, {name}!
      </Text>

      {/* Step 2: placeholder + keyboardType="numeric" */}
      <Text style={[styles.label, { color: theme.text }]}>
        Age (numeric keyboard)
      </Text>
      <TextInput
        style={[styles.input, { color: theme.text, borderColor: theme.border }]}
        value={age}
        onChangeText={setAge}
        placeholder="e.g. 19"
        placeholderTextColor="#888888"
        keyboardType="numeric"
      />

      {/* Step 3: counter using the built-in Button */}
      <Text style={[styles.label, { color: theme.text }]}>Counter</Text>
      <View style={styles.counterRow}>
        <Button title="-" onPress={() => setCount(count - 1)} color="#555555" />
        <Text style={[styles.count, { color: theme.text }]}>{count}</Text>
        <Button title="+" onPress={() => setCount(count + 1)} color="#555555" />
      </View>

      {/* Step 4: Pressable, style is a function that receives { pressed } */}
      <Pressable
        onPress={() => setCount(0)}
        style={({ pressed }) => [
          styles.pressable,
          { backgroundColor: pressed ? "#999999" : "#333333" },
        ]}
      >
        <Text style={styles.pressableText}>Reset counter (Pressable)</Text>
      </Pressable>

      {/* Step 5: Switch uses value and onValueChange */}
      <View style={styles.switchRow}>
        <Text style={[styles.switchLabel, { color: theme.text }]}>
          Dark Mode
        </Text>
        <Switch value={darkMode} onValueChange={setDarkMode} />
      </View>

      {/* Step 6: button that shows the Alert */}
      <Button title="SHOW ALERT" onPress={showAlert} color="#555555" />

      <Text style={[styles.sectionTitle, { color: theme.text }]}>
        Favorite Foods
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.bg }]}>
      <StatusBar barStyle={darkMode ? "light-content" : "dark-content"} />

      {/* Step 7: FlatList with data, renderItem, and keyExtractor */}
      <FlatList
        data={foods}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <View style={[styles.foodItem, { backgroundColor: theme.card }]}>
            <Text style={{ color: theme.text }}>
              {index + 1}. {item.name}
            </Text>
          </View>
        )}
        ListHeaderComponent={header}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  listContent: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
  },
  label: {
    fontSize: 12,
    marginTop: 12,
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
  },
  greeting: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 12,
  },
  counterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  count: {
    fontSize: 24,
    fontWeight: "bold",
  },
  pressable: {
    marginTop: 14,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
  },
  pressableText: {
    color: "#ffffff",
    fontWeight: "bold",
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 14,
  },
  switchLabel: {
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 20,
    marginBottom: 8,
  },
  foodItem: {
    padding: 10,
    borderRadius: 6,
    marginBottom: 6,
  },
});