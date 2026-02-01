import SugestionsArea from "@/components/sugestions/sugestionsArea";
import GeneralHeader from "@/components/ui/GeneralHeader";
import { colors } from "@/styles/colors";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Sugestions() {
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
      <GeneralHeader>
        <View>
          <Text className="text-gray-950 text-2xl">Sugestoes de Amizade</Text>
        </View>
      </GeneralHeader>

      <SugestionsArea />
    </SafeAreaView>
  );
}
