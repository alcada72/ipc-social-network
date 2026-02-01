import { HomeFeed } from "@/components/home/HomeFeed";
import HomeHeader from "@/components/home/homeHeader";
import { colors } from "@/styles/colors";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      style={{
        flex: 1,
        backgroundColor: colors.text.primary,
        width: "100%",
        height: "100%",
        padding: 0,
        elevation: 0,
      }}
    >
      <HomeHeader />

      <HomeFeed />
    </SafeAreaView>
  );
}
