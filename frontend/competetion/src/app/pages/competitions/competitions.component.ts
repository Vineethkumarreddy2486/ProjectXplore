// import { Component, OnInit } from '@angular/core';
// import { crudInterface } from '../../interfaces/auth';
// import { CrudOperationsService } from '../../services/crud-operations.service';
// import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-competitions',
//   imports: [CommonModule, ReactiveFormsModule],
//   templateUrl: './competitions.component.html',
//   styleUrl: './competitions.component.scss',
// })
// export class CompetitionsComponent implements OnInit {
//   competitionList: crudInterface[] = [];
//   editIndex: number | null = null;
 

//   competitionForm!: FormGroup;
//   constructor(
//     private service: CrudOperationsService,
//     private fb: FormBuilder
//   ) { }

//   ngOnInit(): void {
//     this.initForm(); // method to initialize the component
//     this.fetchAllCompetitions(); // to fetch all competetions
//   }

//   initForm() {
//     this.competitionForm = this.fb.group({
//       title: ['', Validators.required],
//       description: [''],
//       startDate: ['', Validators.required],
//       endDate: ['', Validators.required],
//       status: ['', Validators.required],
//       image: ['', Validators.required]
//     });
//   }

//   fetchAllCompetitions() {
//     this.service.getAll().subscribe({
//       next: (data) => {
//         this.competitionList = data;
//       },
//     });
//   }

//   // ---------------THIS WONT WORK FOR IMAGES, WE MUST USE FORMDATA FOR IMAGES---------------------
//   // onSubmit() {
//   //   if (this.competitionForm.valid) {
//   //     const payload: crudInterface = this.competitionForm.value;
//   //     if (this.editIndex === null) {
//   //       this.service.create(payload).subscribe({
//   //         next: (data) => {
//   //           this.competitionList.push(data);
//   //           this.competitionForm.reset();
//   //         },
//   //       });
//   //     }else{
//   //       this.service.update(this.editIndex,payload).subscribe({
//   //         next:(data)=>{
//   //           const index = this.competitionList.findIndex((c)=>c['id'] === this.editIndex);
//   //           if(index !== -1){
//   //             this.competitionList[index]=data
//   //           }
//   //           this.cancelEdit();
//   //         }
//   //       })
//   //     }
//   //   }
//   // }

//   selectedFile: File | null = null;

//   onFileSelected(event: any) {
//     this.selectedFile = event.target.files[0];
//   }


//   onSubmit() {
//   if (this.competitionForm.valid) {
//     const formData = new FormData();
//     formData.append('title', this.competitionForm.value.title);
//     formData.append('description', this.competitionForm.value.description);
//     formData.append('startDate', this.competitionForm.value.startDate);
//     formData.append('endDate', this.competitionForm.value.endDate);
//     formData.append('status', this.competitionForm.value.status);

//     // Add image only if selected
//     if (this.selectedFile) {
//       formData.append('image', this.selectedFile, this.selectedFile.name);
//     }

//     if (this.editIndex === null) {
//       // Create logic
//       this.service.create(formData).subscribe({
//         next: (data) => {
//           this.competitionList.push(data);
//           this.competitionForm.reset();
//           this.selectedFile = null;
//         },
//         error: (err) => {
//           console.error('Create error:', err);
//         }
//       });
//     } else {
//       // Update logic
//       this.service.update(this.editIndex, formData).subscribe({
//         next: (data) => {
//           const index = this.competitionList.findIndex((c) => c['id'] === this.editIndex);
//           if (index !== -1) {
//             this.competitionList[index] = data;
//           }
//           this.cancelEdit();
//         },
//         error: (err) => {
//           console.error('Update error:', err);
//         }
//       });
//     }
//   }
// }
  

//   cancelEdit() {
//     this.editIndex = null;
//     this.selectedFile = null;
//     this.existingImageUrl = null;
//     this.existingFileName = '';
//     this.competitionForm.reset();
//   }


//   // -------WHEN WE DONT HAVE IMAGE-----------------
//   // onEdit(competition: crudInterface) {
//   //   this.editIndex = competition.id!;
//   //   this.competitionForm.patchValue(competition);
//   // }


//   // with image
// existingImageUrl: string | null = null;
// existingFileName: string = '';

// onEdit(competition: crudInterface) {
//   this.editIndex = competition.id!;
//   this.competitionForm.patchValue({
//     title: competition.title,
//     description: competition.description,
//     startDate: competition.startDate?.split('T')[0], // Extract YYYY-MM-DD
//     endDate: competition.endDate?.split('T')[0],
//     status: competition.status
//   });
//   this.existingImageUrl = competition.image?? null;          // Save existing image path for preview
  
//   // Extract file name from image URL
//   const parts = competition.image?.split('/');
//   this.existingFileName = parts ? parts[parts.length - 1] : '';
// }



//   // onDelete(id: number) {
//   //     this.service.delete(id).subscribe(() => {
//   //       this.competitionList = this.competitionList.filter((comp) => comp['id'] !== id);
//   //     });
//   //   }

//   onDelete(id: number) {
//     const confirmDelete = window.confirm("Are you sure you want to delete this record?");
//     if(confirmDelete){
//       console.log("Deleting competition ID:", id); // Add this
//       this.service.delete(id).subscribe(() => {
//       this.fetchAllCompetitions();                // refresh list after delete
//     });
//     }
    
//   }
// }



import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CrudOperationsService } from '../../services/crud-operations.service';
import { crudInterface } from '../../interfaces/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-competitions',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './competitions.component.html',
  styleUrls: ['./competitions.component.scss']
})
export class CompetitionsComponent implements OnInit {
  competitionForm!: FormGroup;
  competitionList: crudInterface[] = [];
  editIndex: number | null = null;
  selectedFile: File | null = null;
  existingImageUrl: string | null = null;
  existingFileName: string = '';

  constructor(private fb: FormBuilder, private service: CrudOperationsService) {}

  ngOnInit(): void {
    this.initForm();
    this.fetchAllCompetitions();
  }

  initForm() {
    this.competitionForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      startDate: ['', Validators.required],
      endDate: ['', Validators.required],
      status: ['', Validators.required],
      image: [''] // no validators, not binding to file input
    });
  }

  fetchAllCompetitions() {
    this.service.getAll().subscribe({
      next: (data) => (this.competitionList = data),
    });
  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onEdit(competition: crudInterface) {
    this.editIndex = competition.id!;
    this.competitionForm.patchValue({
      title: competition.title,
      description: competition.description,
      startDate: competition.startDate?.split('T')[0],
      endDate: competition.endDate?.split('T')[0],
      status: competition.status,
    });

    this.existingImageUrl = competition.image ?? null;
    const parts = competition.image?.split('/');
    this.existingFileName = parts ? parts[parts.length - 1] : '';
  }

  onSubmit() {
    if (this.competitionForm.valid) {
      const formData = new FormData();
      formData.append('title', this.competitionForm.value.title);
      formData.append('description', this.competitionForm.value.description);
      formData.append('startDate', this.competitionForm.value.startDate);
      formData.append('endDate', this.competitionForm.value.endDate);
      formData.append('status', this.competitionForm.value.status);

      if (this.selectedFile) {
        formData.append('image', this.selectedFile, this.selectedFile.name);
      }

      if (this.editIndex === null) {
        this.service.create(formData).subscribe({
          next: (data) => {
            this.competitionList.push(data);
            this.competitionForm.reset();
            this.selectedFile = null;
            this.existingFileName = '';
          },
        });
      } else {
        this.service.update(this.editIndex, formData).subscribe({
          next: (data) => {
            const index = this.competitionList.findIndex((c) => c.id === this.editIndex);
            if (index !== -1) {
              this.competitionList[index] = data;
            }
            this.cancelEdit();
          },
        });
      }
    }
  }

  cancelEdit() {
    this.editIndex = null;
    this.selectedFile = null;
    this.existingImageUrl = null;
    this.existingFileName = '';
    this.competitionForm.reset();
  }

  onDelete(id: number) {
    const confirmDelete = window.confirm('Are you sure you want to delete this record?');
    if (confirmDelete) {
      this.service.delete(id).subscribe(() => {
        this.fetchAllCompetitions();
      });
    }
  }
}
