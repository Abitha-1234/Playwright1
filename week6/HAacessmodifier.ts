class LoginTest{
     public browserName:string = "Chrome";
     private password:string = "admin123";
     protected userName:string = "tester";
    
     public openApllication():void {
        console.log(`browser:${this.browserName}`);
        console.log("open Appllication")
     }
     public login(){
       console.log(`username:${this.userName}`);
       console.log(`password:${this.password}`);
       console.log("login Successful");


     }

}
const login=new LoginTest();
login.openApllication();
login.login();