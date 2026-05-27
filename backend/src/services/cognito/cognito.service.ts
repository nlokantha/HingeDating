import {SignUpCommand,InitiateAuthCommand,ConfirmSignUpCommand,AuthFlowType} from "@aws-sdk/client-cognito-identity-provider";
import { cognitoClient } from "./cognito.client";
import { CognitoAuthResult, CognitoLoginInput, CognitoSignupInput } from "./cognito.types";
import { COGNITO_CLIENT_ID } from "../../config/config";

export class CognitoService {
    // Sign up a new user
    async signUp(input:CognitoSignupInput){
        const command = new SignUpCommand({
            ClientId:COGNITO_CLIENT_ID!,
            Username: input.email,
            Password: input.password,

            UserAttributes:[
                {
                    Name:"email",
                    Value: input.email
                },
                ...(input.name ? [{
                    Name:"name",
                    Value: input.name
                }] : [])
            ]
        })
        return await cognitoClient.send(command);
    }

    // Confirm user sign up with a confirmation code
    async confirmSignUp(email:string,code:string){
        const command = new ConfirmSignUpCommand({
            ClientId: COGNITO_CLIENT_ID!,
            Username: email,
            ConfirmationCode: code
        })
        return await cognitoClient.send(command);   
    }

    // Login an existing user
    async login(input:CognitoLoginInput):Promise<CognitoAuthResult>{
        const command = new InitiateAuthCommand({
            AuthFlow: AuthFlowType.USER_PASSWORD_AUTH,
            ClientId: COGNITO_CLIENT_ID!,
            AuthParameters:{
                USERNAME: input.email,
                PASSWORD: input.password
            }
        })
        const response = await cognitoClient.send(command);

        const result = response.AuthenticationResult;

        if(!result){
            throw new Error("Authentication failed");
        }

        return {
            accessToken: result.AccessToken,
            idToken: result.IdToken,
            refreshToken: result.RefreshToken,
            expiresIn: result.ExpiresIn
        }
    }

//     // refresh tokens using the refresh token
//     async refreshToken(refreshToken: string) {
//     const command = new InitiateAuthCommand({
//       AuthFlow:
//         COGNITO_CONSTANTS.AUTH_FLOW.REFRESH_TOKEN_AUTH,

//       ClientId:
//         process.env.COGNITO_CLIENT_ID!,

//       AuthParameters: {
//         REFRESH_TOKEN: refreshToken,
//       },
//     });

//     const response = await cognitoClient.send(command);

//     return response.AuthenticationResult;
//   }
}