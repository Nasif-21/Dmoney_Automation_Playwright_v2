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

export async function readGmail(fullBody=false) {
    
      const emailId = await fetchId();

    const api = await request.newContext({
      baseURL : "https://gmail.googleapis.com", 
      extraHTTPHeaders : {
        "Authorization" : `Bearer ${process.env.gmail_access_token}`
      }

    })


       
    const response = await api.get("/gmail/v1/users/me/messages/"+emailId);

    const resJson = await response.json();

    if(fullBody)
    {
      return getfullBody(resJson.payload)
    }
    const latestEmail = resJson.snippet ;

    return latestEmail;

}

function getfullBody(payload: any): string
{
  if(payload?.body?.data)
  {
    return Buffer.from(payload.body.data,"base64url").toString("utf-8")
  }

  for(const part of payload?.parts ??[])
  {
    const text=getfullBody(part)
    if(text) return text
  }
  return ""

}