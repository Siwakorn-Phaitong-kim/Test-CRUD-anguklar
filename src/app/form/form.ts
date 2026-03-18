import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Api } from '../service/api';
@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.scss',
})
export class Form implements OnInit{
  employees: any = {name: ''};
  id: any;

  constructor(
    private api: Api,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id')

    if(this.id) {
      this.api.getById(this.id).subscribe((res: any) => {
        this.employees = res;
      })
    }
  }

  save() {
  if (this.id) {
    this.api.update(this.id, this.employees).subscribe(() => {
      this.router.navigateByUrl('/', { skipLocationChange: false }).then(() => {
        window.location.reload(); 
      });
    });
  } else {
    this.api.create(this.employees).subscribe(() => {
      this.router.navigateByUrl('/', { skipLocationChange: false }).then(() => {
        window.location.reload();
      });
    });
  }
}



  back() {
     this.router.navigate(['/']);
  }
}
