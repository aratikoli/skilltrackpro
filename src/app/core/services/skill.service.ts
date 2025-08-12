import { Injectable } from '@angular/core';
import { Firestore, collection, addDoc, collectionData, deleteDoc, doc } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Skill } from '../../models/skill.model';



@Injectable({ providedIn: 'root' })
export class SkillService {
  constructor(private firestore: Firestore) {}

  getSkills(): Observable<Skill[]> {
    const skillsRef = collection(this.firestore, 'skills');
    return collectionData(skillsRef, { idField: 'id' }) as Observable<Skill[]>;
  }

  addSkill(skill: Skill) {
    const skillsRef = collection(this.firestore, 'skills');
    return addDoc(skillsRef, skill);
  }

  deleteSkill(id: string) {
    const skillDocRef = doc(this.firestore, `skills/${id}`);
    return deleteDoc(skillDocRef);
  }
}
