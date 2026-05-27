import { Component, signal, WritableSignal } from '@angular/core';
import { debounce, email, form, FormField, FormRoot, minLength, pattern, required } from '@angular/forms/signals';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

@Component({
  selector: 'app-contact-form',
  imports: [FormField,FormRoot],
  templateUrl: './contact-form.html',
  styleUrl: './contact-form.css',
})
export class ContactForm {

  contactModel : WritableSignal<ContactFormData> = signal<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });

  successMessage : WritableSignal<string> = signal('');

  contactForm = form(
    this.contactModel,
    (schemaPath) => {
      required(schemaPath.name, { message: 'Name is required' });

      required(schemaPath.email, { message: 'Email is required' });
      email(schemaPath.email, { message: 'Please enter a valid email address' });
      
      required(schemaPath.message, { message: 'Message is required' });
      minLength(schemaPath.message, 10, { message: 'Message must be at least 10 characters long' });
    },
    {
      submission : {
        action: async (field) => {
          this.successMessage.set(`Thanks ${field.name().value()} for using my form !`);
          return;
        },
        onInvalid: (field) => {
          const firstError = field().errorSummary()[0];
          firstError?.fieldTree().focusBoundControl();
        },
      }
    }
  );
  
}
