import React from "react";
import { ActivityIndicator, Modal, Text, View } from "react-native";
type Props = {
  showModal: boolean;
  setshowModal?: (e: boolean) => void;
  message?: string;
};
export default function AwaitingModal({
  showModal,
  setshowModal,
  message,
}: Props) {
  return (
    <Modal
      transparent
      visible={showModal}
      animationType="fade"
      statusBarTranslucent
    >
      <View
        style={{ flex: 1, backgroundColor: "rgba(0,0,0,0.5)" }}
        className="flex items-center justify-center"
      >
        <View
          style={{ elevation: 5 }}
          className="size-56 bg-gray-200 flex items-center justify-center rounded-2xl"
        >
          <ActivityIndicator size={90} color="#007bff" />
          <Text className="text-lg text-black max-w-[95%] text-center">
            {message}
          </Text>
        </View>
      </View>
    </Modal>
  );
}
