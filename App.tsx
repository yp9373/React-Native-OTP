import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { OTPVerificationScreen } from './src/features/otp';
import { demoOTPService } from './src/features/otp/services/otpService';

export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <OTPVerificationScreen recipient="example@gmail.com" service={demoOTPService} />
    </SafeAreaProvider>
  );
}
