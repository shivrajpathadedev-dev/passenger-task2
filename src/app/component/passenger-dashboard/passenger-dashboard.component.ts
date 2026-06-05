import { Component, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/model/passenger';
import { PassengerService } from 'src/app/service/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
passdata!:Array<Ipassenger>
  checkeddata!:number

  constructor(
    private _passengerservice:PassengerService
  ) { }

  ngOnInit(): void {
      this._passengerservice.getdata().subscribe(res=>{
      this.passdata=res
    })
  }

  get getcheckdata():number{
  return this.checkeddata=this.passdata.filter(t =>((t.checkedIn))).length
  }

  trackby(index:number,item:Ipassenger){
    return item.id
  }

}
