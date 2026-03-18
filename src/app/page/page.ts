import { Component, OnInit } from '@angular/core';
import {Api} from '../service/api';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './page.html',
  styleUrl: './page.scss',
})
export class Page implements OnInit { 

  employees: any[] = [];

  constructor(private api: Api, private router: Router) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData() {
    this.api.getAll().subscribe((res: any) => {
      this.employees = res;
    });
  }

  delete(id: number) {
    if(confirm('Delete?')){
      this.api.delete(id).subscribe(() => {
        this.loadData();
      });
    }
  }

  edit(id: number) {
    this.router.navigate(['/edit', id]);
  }

  add() {
    this.router.navigate(['./add']);
  }

}
