import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context';


export interface ScreenWrapperProps {
  children: React.ReactNode;
  bgColor?: string;
}

const ScreenWrapper = ({ children, bgColor }: ScreenWrapperProps) => {
    const {top} = useSafeAreaInsets();
    const paddingTop = top > 0 ? top +5 : 30;

  return (
    <View style={[styles.container, bgColor && { backgroundColor: bgColor }, { paddingTop }]}>
      {children}
    </View>
  )
}


export default ScreenWrapper

const styles = StyleSheet.create({
    container: {
        flex: 1,
    }
})