import api from "@/service/api";
import { colors } from "@/styles/colors";
import { FontAwesome } from "@expo/vector-icons";
import { router } from "expo-router";
import { TouchableOpacity, View } from "react-native";

export default function ButtonReadAll() {
  const HandleReadAllNotofication = async () => {
    const res = await api.post("/notification/read", {});
    if (res.status === 200) router.push("/notifications");
  };
  return (
    <TouchableOpacity onPress={HandleReadAllNotofication}>
      <View className="cursor-pointer rounded-full size-10 overflow-hidden flex items-center justify-center">
        <View className="flex rounded-full size-full items-center justify-center">
          <FontAwesome
            name="check-square-o"
            className="text-green-600 font-semibold"
            color={colors.blue[900]} size={23}
          />
        </View>
      </View>
    </TouchableOpacity>
  );
}
