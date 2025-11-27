import { Component,OnInit,Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router';
import { LoginServiceService } from 'src/app/services/login/login-service.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  
})
export class LoginComponent{

  @Input("config") config: any = {
		type: 1,
		length: 6,
		cssClass: "custom",
		back: {
			stroke: "#2F9688",
			solid: "#f2efd2",
		},
		font: {
			color: "#000000",
			size: "35px",
		},
	};

  errorMessage: string = '';
  status:string='';
  captch_input: any = null;
	code: any = null;
	resultCode: any = null;
	checkCaptchaValue: boolean = false;

  req_body = {
    "user_Name": "",
    "password": "",
    
  };


  constructor(private router: Router,private apiService: LoginServiceService,private toastr: ToastrService) { }

  ngOnInit(): void {
		this.createCaptcha()
	}

  Redirect() {
    this.router.navigate(['/inventory']);
   
  }

  // Function to create a new captcha
	createCaptcha() {
		switch (this.config.type) {
			case 1: // only alpha numaric degits to type
				let char =
					Math.random()
						.toString(24)
						.substring(2, this.config.length) +
					Math.random().toString(24).substring(2, 4);
				this.code = this.resultCode = char.toUpperCase();
				break;
			case 2: 
		}

		setTimeout(() => {
			let captcahCanvas: any = document.getElementById("captcahCanvas");
			var ctx = captcahCanvas.getContext("2d");
			ctx.fillStyle = this.config.back.solid;
			ctx.fillRect(0, 0, captcahCanvas.width, captcahCanvas.height);

			ctx.beginPath();

			captcahCanvas.style.letterSpacing = 15 + "px";
			ctx.font = this.config.font.size + " " + this.config.font.family;
			ctx.fillStyle = this.config.font.color;
			ctx.textBaseline = "middle";
			ctx.fillText(this.code, 40, 50);
			if (this.config.back.stroke) {
				ctx.strokeStyle = this.config.back.stroke;
				for (var i = 0; i < 150; i++) {
					ctx.moveTo(Math.random() * 300, Math.random() * 300);
					ctx.lineTo(Math.random() * 300, Math.random() * 300);
				}
				ctx.stroke();
			}

			// this.captchaCode.emit(char);
		}, 100);
		// Generate captcha code and render it on canvas
	}

  reloadCaptcha(): void {
		this.createCaptcha();
		// Reload captcha by generating a new code
	}

}
