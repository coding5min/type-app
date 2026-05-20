import { View, Text, TouchableOpacity } from "react-native";
import { useRef, useState } from "react";

export default function App() {
  const ref = useRef(0);
  const [state, setState] = useState(0);

  // экран
  const [renderColor, setRenderColor] = useState("#020617");

  // 🧠 отдельное состояние для показа памяти
  const [memoryView, setMemoryView] = useState(0);

  const triggerRenderFlash = () => {
    setRenderColor("#22c55e");
    setTimeout(() => setRenderColor("#020617"), 150);
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: renderColor,
      }}
    >
      {/* 📺 UI */}
      <Text style={{ color: "#fff", fontSize: 20 }}>
        UI (STATE): {state}
      </Text>

      <Text style={{ color: "#fff", fontSize: 20 }}>
        UI (REF): {ref.current}
      </Text>

      {/* 🧠 ПАМЯТЬ */}
      <Text style={{ color: "yellow", fontSize: 18, marginTop: 10 }}>
        MEMORY (REF): {memoryView}
      </Text>

      {/* 🟢 STATE */}
      <TouchableOpacity
        onPress={() => {
          setState(state + 1);
          triggerRenderFlash();
        }}
        style={{
          marginTop: 20,
          backgroundColor: "green",
          padding: 10,
        }}
      >
        <Text style={{ color: "#fff" }}>+1 STATE</Text>
      </TouchableOpacity>

      {/* 🔴 REF */}
      <TouchableOpacity
        onPress={() => {
          ref.current += 1;
          console.log("REF:", ref.current);
        }}
        style={{
          marginTop: 10,
          backgroundColor: "red",
          padding: 10,
        }}
      >
        <Text style={{ color: "#fff" }}>+1 REF (память)</Text>
      </TouchableOpacity>

      {/* 🔥 ПОКАЗАТЬ ПАМЯТЬ */}
      <TouchableOpacity
        onPress={() => {
          setMemoryView(ref.current); // 👈 вытаскиваем из памяти
          triggerRenderFlash();
        }}
        style={{
          marginTop: 10,
          backgroundColor: "orange",
          padding: 10,
        }}
      >
        <Text style={{ color: "#000" }}>ПОКАЗАТЬ MEMORY</Text>
      </TouchableOpacity>
    </View>
  );
}