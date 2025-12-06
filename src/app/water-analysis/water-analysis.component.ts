import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Firestore, collection, collectionData, addDoc, doc, deleteDoc, updateDoc} from '@angular/fire/firestore';
import { RouterOutlet, RouterModule} from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-water-analysis',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterModule, CommonModule],
  templateUrl: './water-analysis.component.html',
  styleUrls: ['./water-analysis.component.css']
})
export class WaterAnalysisComponent {
title = signal('Lab-Finals2');

  admissionDate = signal(new Date());
  sourceAddress = signal('');
  waterStatus = signal('');
  remarks = signal('');

  patient: any[]=[];

  constructor(private firestore: Firestore){
    const patientCollection = collection(this.firestore, 'patient')
    collectionData(patientCollection, {idField: 'id'})
  
  .subscribe(data => {
    this.patient = data;
  });
  }

  addPatient(){
    const date = this.admissionDate();
    const source = this.sourceAddress();
    const status = this.waterStatus();
    const rem = this.remarks();
      if (source && status){
      const patientCollection = collection(this.firestore,'patient');
      addDoc(patientCollection, {date, source, status, rem });
      this.admissionDate.set(new Date());
      this.sourceAddress.set('');
      this.waterStatus.set('');
      this.remarks.set('');
    }
  }

  deletePatient(id:string){
    const patientDoc = doc(this.firestore, 'patient/$(id)');
    deleteDoc(patientDoc);
  }

  updatePatient(id: string, newStatus: string, newSource: string, newDate: string, newRem: string ){
    const patientDoc = doc(this.firestore, 'patient/${id}');
    updateDoc(patientDoc, {age: newStatus, source: newSource, date: newDate, rem: newRem});
  }

}
