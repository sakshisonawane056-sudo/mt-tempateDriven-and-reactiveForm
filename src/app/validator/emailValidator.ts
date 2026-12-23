import { AbstractControl, ValidationErrors } from "@angular/forms";
import { Observable } from "rxjs";

export class EmailValidator {
    static isEmailExistvalidator(control : AbstractControl) : Promise<ValidationErrors | null> {
        let val = control.value as string;
        let promise = new Promise<ValidationErrors | null>((resolve, reject) => {
            setTimeout(() => {
                if(val === "xyz@gmail.com"){
                    resolve({
                        emailExistError : "This email id already exist."
                    })
                }else{
                    resolve(null)
                }
            }, 3000)
        })
        return promise
    }
}

