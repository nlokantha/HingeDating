import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from 'react-native'
import React from 'react'
import Loading from './Loading'
import { hp } from '@/utils/common'

export interface CustomButtonProps extends TouchableOpacityProps {
    style?:ViewStyle,
    onPress?: () => void,
    loading?: boolean,
    children?: React.ReactNode,
    title?: string
}

const Button = ({style,onPress,loading=false,children,title}:CustomButtonProps) => {
    if(loading) {
        return(
            <View style={[styles.button, style, { backgroundColor: "transparent" }]}>
                <Loading/>
            </View>
        )
    }
   return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      {children}
    </TouchableOpacity>
  )
}

export default Button

const styles = StyleSheet.create({
    button: {
         borderRadius: 17,
    borderCurve: "continuous",
    height: hp(6),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "black",
    },
    title: {
        color: "white",
        fontSize: 16,
        fontWeight: "500"
    }
})