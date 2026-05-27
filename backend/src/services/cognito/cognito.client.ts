import {CognitoIdentityProviderClient} from "@aws-sdk/client-cognito-identity-provider";
import { AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY, AWS_REGION } from "../../config/config";

export const cognitoClient = new CognitoIdentityProviderClient({
    region: AWS_REGION!,
    credentials:{
        accessKeyId: AWS_ACCESS_KEY_ID!,
        secretAccessKey: AWS_SECRET_ACCESS_KEY!
    }
})