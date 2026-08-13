import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { ScreenWrapper } from "@/components/ui/screenWrapper";

const ChatScreen = () => {
  return (
    <ScreenWrapper scroll={false}>
      <View>
        <Text>ChatScreen</Text>
      </View>
    </ScreenWrapper>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({});
