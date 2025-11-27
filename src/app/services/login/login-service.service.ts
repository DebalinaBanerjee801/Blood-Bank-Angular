import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders,HttpErrorResponse } from '@angular/common/http';
import { Observable,throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import {LoginModel} from 'src/app/models/login/login-model';
import { ApiDetailsModel } from 'src/app/models/api-details-model';


@Injectable({
  providedIn: 'root'
})
export class LoginServiceService {

  constructor(private http: HttpClient) { }


  // Get data from API
check_Credential(data : any): Observable<any> {
    
  const body=JSON.stringify(data);
  
  const api_url=ApiDetailsModel.base_url+"/Login";
 
   return this.http.post<LoginModel[]>(api_url, body,  {headers: ApiDetailsModel.headerDict,}).pipe(
     catchError(this.handleError)
   );
 
 }

 // Handle HTTP errors
private handleError(error: HttpErrorResponse) {
  let errorMessage = 'An unknown error occurred!';
  if (error.error instanceof ErrorEvent) {
    // Client-side error
    errorMessage = `Error: ${error.error.message}`;
    
  } else {
    // Server-side error
    errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    
  }
  // Log the error message to the console or perform further error handling
  console.error(errorMessage);
  return throwError(errorMessage);
}
}
