import { Injectable } from '@angular/core';
import { environment } from './environment';
import { HttpClient } from '@angular/common/http';


@Injectable({
  providedIn: 'root',
})
export class Api {
  private API = `${environment.api}/employees`
  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(this.API);
  }

  getById(id: number) {
    return this.http.get(`${this.API}/${id}`);
  }

  create(data: any) {
    return this.http.post(this.API, data);
  }

  update(id: number, data: any) {
    return this.http.put(`${this.API}/${id}`, data)
  }

  delete(id: number) {
    return this.http.delete(`${this.API}/${id}`)
  }
}
