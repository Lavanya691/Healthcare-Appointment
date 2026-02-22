import { Component, OnInit } from '@angular/core';
import { HttpService } from '../../services/http.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-patient-appointment',
  templateUrl: './patient-appointment.component.html',
  styleUrls: ['./patient-appointment.component.scss']
})
export class PatientAppointmentComponent implements OnInit {
  appointmentList: any = [];
  patientUsername:any;
  patientUserId:any;
  constructor(public httpService: HttpService) {
  }
  ngOnInit(): void {
    this.getAppointments();
  }
  getAppointments() {
    // alert("ok");
    const userIdString = localStorage.getItem('userId');
    const userId = userIdString ? parseInt(userIdString, 10) : null;
    this.appointmentList
    this.httpService.getAppointmentByPatient(userId).subscribe((data) => {
      this.appointmentList = data;


      if (this.appointmentList.length > 0) {
        const firstAppointment = this.appointmentList[0];
        this.patientUsername = firstAppointment.patient.username;
        this.patientUserId = firstAppointment.patient.id;
      }
      console.log(this.appointmentList);
    })
  }


}
