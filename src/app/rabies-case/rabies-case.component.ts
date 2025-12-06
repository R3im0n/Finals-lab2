import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc} from '@angular/fire/firestore';
import { RouterOutlet, RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rabies-case',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterModule, CommonModule],
  templateUrl: './rabies-case.component.html',
  styleUrls: ['./rabies-case.component.css']
})
export class RabiesCaseComponent {
title = signal('Lab-Finals2');

  admissionDate = signal(new Date());
  patientName1 = signal('');
  patientAge1 = signal<number | null>(null);
  patientGender1 = signal('');
  animalType = signal('');
  rabiesStatus = signal('');
  treatmentGiven = signal('')

  patients: any[]=[];

  constructor(private firestore: Firestore){
    const patientCollection = collection(this.firestore, 'patient')
    collectionData(patientCollection, {idField: 'id'})
  
  .subscribe(data => {
    this.patients = data;
  });
  }

  addPatient(){
    const date = this.admissionDate();
    const name = this.patientName1();
    const age = this.patientAge1();
    const gender = this.patientGender1();
    const type = this.animalType();
    const treat = this.treatmentGiven();
      if (name && age){
      const patientCollection = collection(this.firestore,'patient');
      addDoc(patientCollection, {date, name, age, gender, type, treat });
      this.admissionDate.set(new Date());
      this.patientName1.set('');
      this.patientAge1.set(null);
      this.patientGender1.set('');
      this.animalType.set('');
      this.treatmentGiven.set('');
    }
  }

  deletePatient(id:string){
    const patientDoc = doc(this.firestore, 'patient/$(id)');
    deleteDoc(patientDoc);
  }

  updatePatient(id: string, newName: string, newAge: number, newGender: string, newType: string, newTreat: string ){
    const patientDoc = doc(this.firestore, 'patient/${id}');
    updateDoc(patientDoc, {name: newName, age: newAge, gender: newGender, type: newType, treat: newTreat});
  }

}

