// import { Component, OnInit } from '@angular/core';
// import { FormBuilder, FormGroup, Validators } from '@angular/forms';
// import { HttpService } from '../../services/http.service';

// @Component({
//   selector: 'app-doctor-availability',
//   templateUrl: './doctor-availability.component.html',
//   styleUrls: ['./doctor-availability.component.scss']
// })
// export class DoctorAvailabilityComponent implements OnInit {
//   itemForm: FormGroup;
//   formModel:any={};
//   responseMessage:any;
//   isAdded: boolean=false;
//   // aval=['Select Availability','Yes','No']
//   constructor(public httpService:HttpService,private formBuilder: FormBuilder) {
//     this.itemForm = this.formBuilder.group({
//       doctorId: [this.formModel.doctorId,[ Validators.required,Validators.min(1)]],
//       availability: ['',[ Validators.required]]
//   });
//    }
//   ngOnInit(): void {
    
//   }
//   onSubmit()
//   {
//     const userIdString = localStorage.getItem('userId');
//     const userId = userIdString ? parseInt(userIdString, 10) : null;
//     this.itemForm.controls['doctorId'].setValue(userId);
//     this.httpService.updateDoctorAvailability(this.itemForm.controls['doctorId'].value,this.itemForm.controls['availability'].value).subscribe((data)=>{
//       debugger;
//       this.itemForm.reset();
//       this.responseMessage="Availability Save Successfully";
//       setTimeout(() => {
//         this.responseMessage=null;
//       }, 2000);
//       this.isAdded=false;
//     })
    
//   }

// }




import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpService } from '../../services/http.service';

@Component({
  selector: 'app-doctor-availability',
  templateUrl: './doctor-availability.component.html',
  styleUrls: ['./doctor-availability.component.scss']
})
export class DoctorAvailabilityComponent implements OnInit {
  itemForm: FormGroup;
  formModel:any={};
  responseMessage:any;
  isAdded: boolean=false;
  doctors: any[] = [];

  constructor(public httpService:HttpService, private formBuilder: FormBuilder) {
    this.itemForm = this.formBuilder.group({
      doctorId: ['', [Validators.required, Validators.min(1)]],
      availability: ['', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Fetch the list of doctors from the backend
    this.httpService.getDoctors().subscribe(data => {
      this.doctors = data;
    });
  }

  onSubmit() {
    const userIdString = localStorage.getItem('userId');
    const userId = userIdString ? parseInt(userIdString, 10) : null;
    this.itemForm.controls['doctorId'].setValue(userId);
    this.httpService.updateDoctorAvailability(this.itemForm.controls['doctorId'].value, this.itemForm.controls['availability'].value).subscribe(() => {
      this.itemForm.reset();
      this.responseMessage = "Availability Save Successfully";
      setTimeout(() => {
        this.responseMessage = null;
      }, 2000);
      this.isAdded = false;
    });
  }
}
