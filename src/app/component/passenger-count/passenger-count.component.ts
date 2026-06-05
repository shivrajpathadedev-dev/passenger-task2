import { Component, Input, OnInit } from '@angular/core';
import { Ipassenger } from 'src/app/model/passenger';

@Component({
  selector: 'app-passenger-count',
  templateUrl: './passenger-count.component.html',
  styleUrls: ['./passenger-count.component.scss']
})
export class PassengerCountComponent implements OnInit {
@Input() checkepass!:number
@Input() totalpass!:number

  constructor() { }

  ngOnInit(): void {
  }

}
