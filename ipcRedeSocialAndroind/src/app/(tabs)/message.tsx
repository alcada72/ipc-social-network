import MessageArea from "@/components/chat/messageArea";
import GeneralHeader from "@/components/ui/GeneralHeader";
import { colors } from "@/styles/colors";
import { Dimensions, ScrollView, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
const { width, height } = Dimensions.get("window");
export default function Message() {
  return (
    <SafeAreaView
      style={{ flex:1, width, height, backgroundColor: colors.text.primary }}
    >
      <GeneralHeader>
        <Text className="text-2xl text-gray-900 font-medium">Messagens</Text>
      </GeneralHeader>
      <ScrollView
        showsHorizontalScrollIndicator={false}
        style={{ paddingHorizontal: 10, backgroundColor: colors.text.primary }}
      >
        <MessageArea/>
      </ScrollView>
    </SafeAreaView>
  );
}
