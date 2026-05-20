import { View, TouchableOpacity, Animated } from "react-native";
import { useRef } from "react";
import { styles } from "./styles/global";

export default function Anim() {
  const scale = useRef(new Animated.Value(1)).current;

  const run = () => {
    Animated.sequence([
      Animated.timing(scale, { toValue: 0.8, duration: 100, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1.2, duration: 100, useNativeDriver: true }),
      Animated.timing(scale, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={run}>
        <Animated.View
          style={[
            styles.box,
            { transform: [{ scale }] }
          ]}
        />
      </TouchableOpacity>
    </View>
  );
}