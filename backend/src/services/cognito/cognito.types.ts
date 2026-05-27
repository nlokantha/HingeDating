export interface CognitoSignupInput {
    email:string;
    password:string;
    name?:string;
}

export interface CognitoLoginInput {
  email: string;
  password: string;
}

export interface CognitoAuthResult {
  accessToken?: string;
  idToken?: string;
  refreshToken?: string;
  expiresIn?: number;
}

export interface CognitoUserPayload {
  sub: string;
  email: string;
  username: string;
}