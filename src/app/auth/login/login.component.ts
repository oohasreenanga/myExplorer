import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent {
  phone = '';
  otp = '';
  otpSent = false;
  userName = '';

  constructor(private auth: AuthService) {}

  // Validate phone
  isPhoneValid(): boolean {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(this.phone);
  }

  getOtp() {
    if (!this.isPhoneValid()) return;
    this.auth.sendOtp(this.phone);
    this.otpSent = true;
  }

  login() {
    if (!this.otp) return;
    const res = this.auth.login(this.phone, this.otp);
    if (res.success) {
      this.userName = res.name; // show welcome message
      this.phone = '';
      this.otp = '';
      this.otpSent = false;
    } else {
      alert('Invalid OTP');
    }
  }
}
