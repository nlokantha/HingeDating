import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenWrapper from '@/components/ui/ScreenWrapper'
import { hp, wp } from '@/utils/common'
import Button from '@/components/ui/Button'
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router'


const Welcome = () => {
    const router = useRouter()
  return (
        // <LinearGradient colors={["#FF5A5F", "#FFB400"]} style={{flex: 1}}>
    <ScreenWrapper>
      <View style = {styles.container}>
        <Text>Welcome</Text>
        <View style={styles.buttonsContainer}>
            <Button title="Create Account" onPress={()=>router.push("/(auth)/register")} />
        <Button style={styles.loginButton} onPress={()=>router.push("/(auth)/login")}>
            <Text style={styles.loginButtonText}>Sign In</Text>
            </Button>
        </View>
      </View>
    </ScreenWrapper>
            // </LinearGradient>
  )
}

export default Welcome

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: wp(4),
  },
  buttonsContainer: {
    marginTop: hp(2),
    gap: hp(1)
  },
  loginButton: {
    backgroundColor: "transparent",
  },
  loginButtonText: {
    color: "black",
    fontSize: 16,
    fontWeight: "500"
  }
})