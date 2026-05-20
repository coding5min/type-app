import { View, Text, TouchableOpacity } from "react-native";
import { useRef, useState } from "react";
import { styles } from "./styles/global";

export default function RefScreen() {
  const countRef = useRef(0);
  const [refresh, setRefresh] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>useRef</Text>

      <Text style={styles.text}>
        Ref: {countRef.current}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          countRef.current += 1;
          setRefresh(refresh + 1);
        }}
      >
        <Text style={styles.btnText}>+1</Text>
      </TouchableOpacity>
    </View>
  );
}