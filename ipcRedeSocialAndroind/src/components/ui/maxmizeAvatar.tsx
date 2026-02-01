import baseURL from "@/service/baseUrl";
import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  ScrollView,
  TouchableOpacity,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
type Props = {
  image: string;

  showModal: boolean;
  setshowModal: (e: boolean) => void;
};
const { width, height } = Dimensions.get("window");
export default function MaxmizeAvatar({
  image,
  showModal,
  setshowModal,
}: Props) {
  return (
    <SafeAreaView
      style={{ flex: 1,top:0, height, width, position: "absolute", zIndex: 9999999999 }}
    >
      <ImageBackground
        source={{ uri: baseURL + image }}
        style={{ flex: 1, height, width, position: "relative", zIndex: 9999999999999 }}
        blurRadius={10}
        resizeMode="cover"
      >
        <View
          style={{
            flex: 1,
            paddingTop:10,
            paddingHorizontal:20,
            top: 0,
            width,
            position: "absolute",
            zIndex: 99,
          }}
        >
          <TouchableOpacity onPress={() => setshowModal(false)}>
            <Feather name="arrow-left" size={30} color={colors.primary} />
          </TouchableOpacity>
        </View>
        <View
          style={{
            width,
            height,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="overflow-hidden rounded-2xl"
          >
            <Image
              source={{ uri: baseURL + image }}
              style={{ width, height }}
              resizeMode="contain"
            />
          </ScrollView>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
}

