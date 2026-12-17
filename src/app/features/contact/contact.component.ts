import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  protected readonly mode = signal<'briefing' | 'conversa'>('briefing');
  protected readonly state = signal<'edit' | 'ready' | 'copied' | 'copy-error'>('edit');
  protected readonly summary = signal('');
  protected readonly needs = [
    'Criar um sistema ou produto', 'Modernizar um sistema existente',
    'Integrar sistemas ou processos', 'Melhorar ou corrigir uma solução',
    'Receber consultoria técnica', 'Ainda não sei',
  ];
  protected readonly channels = ['WhatsApp', 'E-mail'];
  protected readonly submitted = signal(false);
  protected readonly form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
    company: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true }),
    need: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/\S/)] }),
    channel: new FormControl('WhatsApp', { nonNullable: true, validators: [Validators.required] }),
  });

  constructor() {
    this.form.controls.channel.valueChanges.subscribe(() => this.updatePhoneValidation());
    this.updatePhoneValidation();
  }

  protected selectMode(mode: 'briefing' | 'conversa'): void {
    this.mode.set(mode);
    this.submitted.set(false);
    this.state.set('edit');
    const need = this.form.controls.need;
    if (mode === 'conversa') need.disable({ emitEvent: false });
    else need.enable({ emitEvent: false });
  }

  private updatePhoneValidation(): void {
    const phone = this.form.controls.phone;
    phone.setValidators(this.form.controls.channel.value === 'WhatsApp'
      ? [Validators.required, Validators.pattern(/\S/)] : []);
    phone.updateValueAndValidity({ emitEvent: false });
  }

  protected invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted());
  }

  protected prepare(): void {
    this.submitted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      document.querySelector<HTMLElement>('.contact-form .ng-invalid:not(form):not(fieldset)')?.focus();
      return;
    }
    const value = this.form.getRawValue();
    this.summary.set([
      'Contato HighTech',
      'Nome: ' + value.name.trim(), 'Empresa: ' + value.company.trim(),
      'E-mail: ' + value.email.trim(),
      ...(value.phone.trim() ? ['WhatsApp: ' + value.phone.trim()] : []),
      ...(this.mode() === 'briefing' ? ['Necessidade: ' + value.need] : []),
      'Descrição: ' + value.message.trim(), 'Canal de retorno: ' + value.channel,
    ].join('\n'));
    this.state.set('ready');
  }

  protected async copySummary(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.summary());
      this.state.set('copied');
    } catch {
      this.state.set('copy-error');
    }
  }

  protected edit(): void {
    this.state.set('edit');
    this.submitted.set(false);
  }
}
