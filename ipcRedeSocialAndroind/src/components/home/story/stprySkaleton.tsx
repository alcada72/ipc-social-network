import { colors } from "@/styles/colors";
import React from "react";
import { Dimensions, View } from "react-native";

const { width, height } = Dimensions.get("window");
export default function StorySkaleton() {
  return (
    <View
      className="animate-pulse"
      style={{
        width: width * 0.2 + 30,
        height: width / 2 - 20,
        borderRadius: 16,
        backgroundColor: "#ddd",
        marginHorizontal: 5,
        overflow: "hidden",
        position: "relative",
      }}
    >
      <View
        style={{
          width: "100%",
          height: "100%",
          overflow: "hidden",
        }}
      ></View>
      <View
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.3)",
          alignItems: "flex-start",
          justifyContent: "space-between",
          padding: 5,
        }}
      >
        <View
          className=" animate-pulse border-2 border-gray-400"
          style={{
            width: 55,
            height: 55,
            padding: 2,
            borderCurve: "circular",
            borderColor: colors.gray[700],
            borderWidth: 3,
            backgroundColor: "#9ca3af",
            borderRadius: 99999,
            overflow: "hidden",
            alignItems: "center",
            justifyContent: "center",
          }}
        ></View>

        <View
          className="animate-pulse"
          style={{
            width: "100%",
            borderRadius: 24,
            backgroundColor: "#9ca3af",
          }}
        ></View>
      </View>
    </View>
  );
}
