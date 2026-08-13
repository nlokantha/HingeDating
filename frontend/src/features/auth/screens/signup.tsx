import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { ScreenWrapper } from '@/components/ui/screenWrapper'
import { useAppTheme } from '@/theme/theme-provider'
import { AppText } from '@/components/ui/app-text'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useRouter } from 'expo-router'

const SignupScreen = () => {
  const {colors} = useAppTheme()
  const router = useRouter()
  return (
    <ScreenWrapper scroll={false} >
    <View>
      <AppText style={[ styles.title, { color: colors.text } ]}>What is your name</AppText>
    </View>
    <View style={{gap: 10, marginTop: 20}}>
      <Input placeholder='First name' variant="default"/>
      <Input placeholder='Last name' variant="default"/>
    </View>
    <Button label='Continue' onPress={() => router.push('/email')}/>
    </ScreenWrapper>
  )
}

export default SignupScreen

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontFamily:"SFRounded-Bold",
  }
})