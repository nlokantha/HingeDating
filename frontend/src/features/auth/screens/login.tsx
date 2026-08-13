import { StyleSheet, Text, View } from 'react-native'
import { ScreenWrapper } from '@/components/ui/screenWrapper'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { useRouter } from 'expo-router'

const LoginScreen = () => {
  const router = useRouter()
  return (
    <ScreenWrapper scroll={false} >
    <View style={{gap: 10}}>
      <Input label='Email' placeholder='Enter your email' />
      <Input label='Password' placeholder='Enter your password' secureTextEntry />
    </View>
    <Button label='create account' variant='ghost' onPress={() => router.push('/(auth)/signup')} />
    <Button label='Log In' onPress={() => router.push("/(tabs)")} />
    </ScreenWrapper>
  )
}

export default LoginScreen

const styles = StyleSheet.create({})