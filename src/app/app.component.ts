import {Component, inject} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators
} from '@angular/forms';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import {MatButtonModule} from '@angular/material/button';


@Component({
  selector: 'app-root',
  providers: [provideNativeDateAdapter()],
  imports: [RouterOutlet, MatFormFieldModule, MatInputModule, MatSelectModule, ReactiveFormsModule, MatDatepickerModule, MatButtonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'forms';
  private formBuilder = inject(FormBuilder);

  forbiddenEmailValidator = (forbiddenEmail: string): ValidatorFn => {
    return (control: AbstractControl): ValidationErrors | null => {
      return control.value === forbiddenEmail ? {forbiddenEmail: true} : null;
    };
  };


  feedbackForm = new FormGroup({
    firstName: new FormControl('', [Validators.required]),
    lastName: new FormControl('', [Validators.required]),
    dateOfBirth: new FormControl('', [Validators.required]),
    framework: new FormControl('', [Validators.required]),
    frameworkVersion: new FormControl("", [Validators.required]),
    email: new FormControl('', [Validators.required, this.forbiddenEmailValidator('test@test.test')]),
    hobbies: this.formBuilder.array([], [Validators.required])
  })

  isSubmitClicked = false;

  get hobbies() {
    return this.feedbackForm.get('hobbies') as FormArray;
  }

  createHobby() {
    return this.formBuilder.group({
      name: [''],
      duration: ['']
    });
  }

  addHobbies() {
    this.hobbies.push(this.createHobby());
  }

  onSubmit() {
    this.isSubmitClicked = true;
    if (this.feedbackForm.invalid) {
      this.feedbackForm.markAllAsTouched();
      return;
    }

    alert(JSON.stringify(this.feedbackForm.value, null, 2));
  }


  feVersions: Record<string, string[]> = {
    'angular': ['1.1.1', '1.2.1', '1.3.3'],
    'react': ['2.1.2', '3.2.4', '4.3.1'],
    'vue': ['3.3.1', '5.2.1', '5.1.3']
  }


  chooseLanguage() {
    const language = this.feedbackForm.value.framework ?? '';
    return this.feVersions[language];
  }

}
