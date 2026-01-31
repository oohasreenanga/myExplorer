import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private users: any[] = [];
  private otp = '123456'; // mock OTP

  signup(name: string, phone: string, otp: string) {
    if (otp === this.otp) {
      this.users.push({ name, phone });
      return { success: true };
    }
    return { success: false };
  }

  login(phone: string, otp: string) {
    if (otp === this.otp) {
      const user = this.users.find(u => u.phone === phone);
      return user ? { success: true, name: user.name } : { success: false };
    }
    return { success: false };
  }

  sendOtp(phone: string) {
    alert('OTP sent: 123456'); // mock
  }
}
