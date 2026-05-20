import { View, Text, TouchableOpacity } from "react-native";
import { useRef, useState } from "react";
import { styles } from "./styles/global";

export default function Compare() {
  const ref = useRef(0);
  const [state, setState] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Compare</Text>

      <Text style={styles.text}>STATE: {state}</Text>
      <Text style={styles.text}>REF: {ref.current}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          ref.current++;
          setState(state + 1);
        }}
      >
        <Text style={styles.btnText}>+1 BOTH</Text>
      </TouchableOpacity>
    </View>
  );
}