import { Component, OnInit } from '@angular/core';
import { CrudOperationsService } from '../../services/crud-operations.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-submit-projects',
  imports: [],
  templateUrl: './submit-projects.component.html',
  styleUrl: './submit-projects.component.scss'
})
export class SubmitProjectsComponent implements OnInit{

  constructor(private service:CrudOperationsService, private route:ActivatedRoute){}
  
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(id).subscribe({
      next:(data)=>{
        console.log(data)
      }
    })
  }
}
