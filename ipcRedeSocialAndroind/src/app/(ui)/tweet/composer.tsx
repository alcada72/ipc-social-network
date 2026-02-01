import TweetCreatPost from "@/components/tweet/TweetCreatPost";
import { colors } from "@/styles/colors";
import React from "react";
import { Dimensions } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");
export default function Composer() {
  return (
    <SafeAreaView
      edges={["top"]}
      style={{
        flex: 1,
        backgroundColor: colors.text.primary,
        width: width,
        height: height,
        padding: 0,
        elevation: 0,
      }}
    >
      <TweetCreatPost />
    </SafeAreaView>
  );
}
