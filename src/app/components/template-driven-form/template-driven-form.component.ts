import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-template-driven-form',
  templateUrl: './template-driven-form.component.html',
  styleUrls: ['./template-driven-form.component.scss']
})
export class TemplateDrivenFormComponent implements OnInit {
 title = 'templateDrivan-form-1';
   @ViewChild("signUpform") signUpform!:NgForm;
  constructor() { }

  ngOnInit(): void {
  }

   Onsign(){
    console.log(this.signUpform.value);
}

}
