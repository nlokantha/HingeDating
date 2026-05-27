import { CognitoService } from "../../services/cognito/cognito.service";


const cognito  = new CognitoService();

export class AuthService{
    async signUp(input:{email:string,password:string,name?:string}){
        return await cognito.signUp(input);
    }

    async login(input:{email:string,password:string}){
        return await cognito.login(input);
    }
    
    async confirmSignUp(email:string,code:string){
        return await cognito.confirmSignUp(email,code);
    }
}