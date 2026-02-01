import { colors } from "@/styles/colors";
import { Feather } from "@expo/vector-icons";

export const formatIconLink = (Link: string) => {
  if (Link.toLocaleLowerCase().includes("facebook")) {
    return <Feather name="facebook" size={18} color={colors.primary} />;
  } else if (Link.toLocaleLowerCase().includes("youtube")) {
    return <Feather name="youtube" size={18} color={colors.red[900]} />;
  } else if (Link.toLocaleLowerCase().includes("instagram")) {
    return <Feather name="instagram" size={18} color={colors.red[900]} />;
  } else if (Link.toLocaleLowerCase().includes("linkedin")) {
    return <Feather name="linkedin" size={18} color={colors.primary} />;
  } else if (Link.toLocaleLowerCase().includes("twitter")) {
    return <Feather name="twitter" size={18} color={colors.primary} />;
  } else if (Link.toLocaleLowerCase().includes("chrome")) {
    return <Feather name="chrome" size={18} color={colors.primary} />;
  } else if (Link.toLocaleLowerCase().includes("message")) {
    return <Feather name="message-square" size={18} color={colors.primary} />;
  } else {
    return <Feather name="globe" size={18} color={"#333"} />;
  }
};
