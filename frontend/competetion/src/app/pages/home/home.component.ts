import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { CrudOperationsService } from '../../services/crud-operations.service'; 
import { crudInterface } from '../../interfaces/auth'; 
import { DatePipePipe } from '../../pipes/date-pipe.pipe';
// import { RouterLink, RouterModule } from "../../../../node_modules/@angular/router/router_module.d-Bx9ArA6K";
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-home',
  imports: [CommonModule, DatePipePipe,RouterModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
// competitions = [
//   {
//     title: 'AI Innovation Challenge',
//     description: 'Develop AI solutions that address real-world problems in healthcare, education, or sustainability.',
//     image: '/images/AI-Innovation-Challenge.jpg',
//     badge: 'Deadline Soon',
//     badgeColor: 'bg-danger text-white',
//     endDate: 'May 30, 2025',
//     teams: 48,
//   },
//   {
//     title: 'Web Development Hackathon',
//     description: 'Create innovative web applications that solve problems for local businesses or communities.',
//     image: '/images/hackathon.jpg',
//     badge: '',
//     badgeColor: '',
//     endDate: 'June 15, 2025',
//     teams: 35,
//   },
//   {
//     title: 'IoT Solutions Competition',
//     description: 'Build Internet of Things solutions that improve efficiency, safety, or quality of life.',
//     image: '/images/iot.jpg',
//     badge: 'New',
//     badgeColor: 'bg-warning text-dark',
//     endDate: 'July 10, 2025',
//     teams: 22,
//   }
// ];


competitions:crudInterface[]=[]

constructor(private service:CrudOperationsService){}
ngOnInit(): void {
  this.service.getAll().subscribe({
    next:(data)=>{
      this.competitions=data || [];
    },
    error:(err)=>{
      console.error('Failed to load competetions',err?.error?.error || err.errorMessage)
    }
  })
}


getStatusColor(status:string):string{
switch(status){
  case 'upcoming':
    return 'bg-warning text-dark';
  case 'Ongoing':
    return 'bg-danger text-white';
  case 'completed':
    return 'bg-secondary text-white';
  default:
    return 'bg-primary text-white';
}
}



steps = [
  {
    icon: 'bi bi-person-plus-fill',
    title: 'Register',
    description: 'Create an account and complete your profile with your college information.'
  },
  {
    icon: 'bi bi-trophy',
    title: 'Join Competition',
    description: 'Browse available competitions and register for those that match your interests.'
  },
  {
    icon: 'bi bi-cloud-upload',
    title: 'Submit Project',
    description: 'Work on your project and submit it before the deadline with all required materials.'
  },
  {
    icon: 'bi bi-award',
    title: 'Win Prizes',
    description: 'Get your projects evaluated by experts and win recognition and exciting prizes.'
  }
];


}
