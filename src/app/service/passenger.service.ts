import { Injectable } from '@angular/core';
import { Ipassenger, Ires } from '../model/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
passenger:Array<Ipassenger>= [
  {
    id: "101",
    fullname: "Rahul Patil",
    checkedIn: true,
    checkInDate: 1717500000000,
    children: null
  },
  {
    id: "102",
    fullname: "Sneha Joshi",
    checkedIn: false,
    checkInDate: null,
    children: [
      { name: "Aarav", age: 8 },
      { name: "Anaya", age: 5 }
    ]
  },
  {
    id: "103",
    fullname: "Vikas Sharma",
    checkedIn: true,
    checkInDate: 1717600000000,
    children: null
  },
  {
    id: "104",
    fullname: "Priya Deshmukh",
    checkedIn: true,
    checkInDate: 1717700000000,
    children: [
      { name: "Riya", age: 3 }
    ]
  },
  {
    id: "105",
    fullname: "Amit Kulkarni",
    checkedIn: false,
    checkInDate: null,
    children: null
  }
];
  constructor() { }

getdata():Observable<Ipassenger[]>{
  return of(this.passenger)
}

removepassenger(removeid:string):Observable<Ires<Ipassenger>>{
  let get_index=this.passenger.findIndex(t=>t.id===removeid)
  let remove=this.passenger.splice(get_index,1)

  return of({
    msg:`The passenger ${remove[0].fullname} is removed successfully!!!`,
    data:remove[0]
  })
}

updatepassenger(updatepassenger:Ipassenger):Observable<Ires<Ipassenger>>{
  let get_index=this.passenger.findIndex(t=>t.id===updatepassenger.id)
  this.passenger[get_index]=updatepassenger

  return of({
    msg:`The passenger ${updatepassenger.fullname} is updated succefully!!!`,
    data:updatepassenger
  })
}

}
