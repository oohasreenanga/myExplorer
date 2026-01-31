import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss'],
})
export class SignupComponent {
  name = '';
  phone = '';
  otp = '';
  otpSent = false;

  constructor(private auth: AuthService) {}

  getOtp() {
    if (!this.isNameValid() || !this.isPhoneValid()) return;
    this.auth.sendOtp(this.phone);
    this.otpSent = true;
  }

  signup() {
    if (!this.otp) return;
    const res = this.auth.signup(this.name, this.phone, this.otp);
    if (res.success) {
      alert('Signup successful');
      // Reset form
      this.name = '';
      this.phone = '';
      this.otp = '';
      this.otpSent = false;
    } else {
      alert('Invalid OTP');
    }
  }

  // Validation functions
  isNameValid(): boolean {
    return this.name.trim().length > 0;
  }

  isPhoneValid(): boolean {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(this.phone);
  }
}
