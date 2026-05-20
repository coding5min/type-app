import { View, Text, TouchableOpacity } from "react-native";
import { useState } from "react";
import { styles } from "./styles/global";

export default function State() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>useState</Text>

      <Text style={styles.text}>
        {count}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => setCount(count + 1)}
      >
        <Text style={styles.btnText}>+1</Text>
      </TouchableOpacity>
    </View>
  );
}