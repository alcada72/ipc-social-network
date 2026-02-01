import ButtonReadAll from "@/components/notifications/button-readAll";
import NotificationsArea from "@/components/notifications/notificationsArea";
import GeneralHeader from "@/components/ui/GeneralHeader";
import { colors } from "@/styles/colors";
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Notifications() {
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
        <View className="flex-row items-center justify-between gap-2">
          <View style={{ flex: 1 }} className="flex-col">
            <Text className="text-2xl font-medium text-gray-900">
              Notificações
            </Text>
          </View>
          <ButtonReadAll />
        </View>
      </GeneralHeader>
      <NotificationsArea />
    </SafeAreaView>
  );
}
