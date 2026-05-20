import { View, Text, TouchableOpacity } from "react-native";
import { useRef, useState } from "react";

export default function App() {
  const countRef = useRef(0);
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      
      <Text>STATE: {count}</Text>
      <Text>REF: {countRef.current}</Text>

      <TouchableOpacity
        onPress={() => {
          countRef.current += 1;
          setCount(count + 1);
        }}
        style={{ marginTop: 20, padding: 10, backgroundColor: "blue" }}
      >
        <Text style={{ color: "#fff" }}>+1 BOTH</Text>
      </TouchableOpacity>

    </View>
  );
}