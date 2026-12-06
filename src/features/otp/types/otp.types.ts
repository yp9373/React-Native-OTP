export interface OTPService {
  verify(code: string, signal: AbortSignal): Promise<'verified' | 'invalid'>;
  resend(signal: AbortSignal): Promise<void>;
}
