import { request } from "@playwright/test";
import * as dotenv from "dotenv"
dotenv.config()

async function fetchId()
{
    const api=await request.newContext({
        baseURL:"https://gmail.googleapis.com",
        extraHTTPHeaders:{
            "Authorization" : `Bearer ${process.env.gmail_access_token}`
        }
    });

    const response=await api.get("/gmail/v1/users/me/messages")
    let data=await response.json()
    let emailId= await data.messages[0].id;

    return emailId

}

export async function readGmail() {
    
      const emailId = await fetchId();

    const api = await request.newContext({
      baseURL : "https://gmail.googleapis.com", 
      extraHTTPHeaders : {
        "Authorization" : `Bearer ${process.env.gmail_access_token}`
      }

    })


       
    const response = await api.get("/gmail/v1/users/me/messages/"+emailId);

    const resJson = await response.json();

    const latestEmail = resJson.snippet ;

    return latestEmail;
}