
import { LoadingIndicator } from "@/components/ui/loading-indicator";
import { ScreenWrapper } from "@/components/ui/screenWrapper";
import { Redirect } from "expo-router";
import { Text, View, StyleSheet } from "react-native";

export default function Index() {
  return (
    <Redirect href="/(auth)" />
  )
  // return (
  //   <ScreenWrapper scroll={false} >

  //   <View style={styles.container}>
  //     <LoadingIndicator label="Loading..." />
  //   </View>
  //   </ScreenWrapper>
  // );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor:"red"
  },
});
