import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, InputTextModule, ButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Login {
  private formBuilder = inject(FormBuilder);
  protected loginInputs = this.formBuilder.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  private readonly formValue = toSignal(this.loginInputs.valueChanges, {
    initialValue: this.loginInputs.value,
  });

  errors = computed(() => {
    this.formValue(); // Track form value changes
    return this.collectErrors();
  });

  protected isInvalid(controlName: string): boolean {
    const control = this.loginInputs.get(controlName);
    return !!(control?.invalid && (control?.touched || control?.dirty));
  }

  // Build a full error map for all controls
  private collectErrors() {
    const emailCtrl = this.loginInputs.get('email');
    const passwordCtrl = this.loginInputs.get('password');

    const emailErrors: string[] = [];
    const passwordErrors: string[] = [];

    if (emailCtrl?.invalid && (emailCtrl.touched || emailCtrl.dirty)) {
      if (emailCtrl.hasError('required'))
        emailErrors.push('You must enter a value');
      if (emailCtrl.hasError('email')) emailErrors.push('Not a valid email');
    }

    if (passwordCtrl?.invalid && (passwordCtrl.touched || passwordCtrl.dirty)) {
      if (passwordCtrl.hasError('required'))
        passwordErrors.push('You must enter a value');
      if (passwordCtrl.hasError('minlength'))
        passwordErrors.push(
          `Password must be at least ${passwordCtrl.errors?.['minlength'].requiredLength} characters`
        );
    }

    return { email: emailErrors, password: passwordErrors };
  }

  protected onSubmit() {
    if (this.loginInputs.invalid) {
      this.loginInputs.markAllAsTouched();
      return;
    }
    console.log(this.loginInputs);
  }
}
