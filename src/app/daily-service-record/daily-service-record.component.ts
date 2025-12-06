import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc} from '@angular/fire/firestore';
import { RouterOutlet, RouterModule } from '@angular/router';

@Component({
  selector: 'app-daily-service-record',
  standalone: true,
  imports: [CommonModule, RouterOutlet, FormsModule, RouterModule],
  templateUrl: './daily-service-record.component.html',
  styleUrls: ['./daily-service-record.component.css']
})
export class DailyServiceRecordComponent {
  title = signal('Lab-Finals2');

  admissionDate = signal(new Date());
  patientName = signal('');
  patientAge = signal<number | null>(null);
  patientGender = signal('');
  sicknessDiagnosed = signal('');
  treatmentProvided = signal('');
  attendingPhysician = signal('')

  patients: any[] = [];

  constructor(private firestore: Firestore){
    const patientCollection = collection(this.firestore, 'patient')
    collectionData(patientCollection, { idField: 'id' })
      .subscribe({
        next: data => {
          console.log('daily-service-record: patients fetched', data);
          this.patients = data;
        },
        error: err => {
          console.error('daily-service-record: error fetching patients', err);
        }
      });
  }

  addPatient(){
    const date = this.admissionDate();
    const name = this.patientName();
    const age = this.patientAge();
    const gender = this.patientGender();
    const diagnose = this.sicknessDiagnosed();
    const treat = this.treatmentProvided();
    const physi = this.attendingPhysician();
    if (name && age){
    const patientCollection = collection(this.firestore,'patient');
    addDoc(patientCollection, {date, name, age, gender, diagnose, treat, physi });
    this.patientName.set('');
    this.patientAge.set(null);
    this.patientGender.set('');
    this.sicknessDiagnosed.set('');
    this.treatmentProvided.set('');
    this.attendingPhysician.set('');
    }
  }

  deletePatient(id:string){
    const patientDoc = doc(this.firestore, `patient/${id}`);
    deleteDoc(patientDoc);
  }

  updatePatient(id: string, newName: string, newAge: number, newGender: string, newDiagnose: string, newTreat: string, newDate: any){
    const patientDoc = doc(this.firestore, `patient/${id}`);
    updateDoc(patientDoc, {name: newName, age: newAge, gender: newGender, diagnose: newDiagnose, treat: newTreat, date: newDate});
  }

}

