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


/* During automation, we find out that, our gmail api reads the email only to the small portion
 of the mail. So, when we need to read the whole gmail and get the reset link, it causes some
 breaking points which leads to a broken link. To resolve this, we enable a mode inside our
 gmail function called fullBody. That fullBody calles jsonData_variable.payload, which loads the whole
 email of the api. At initial, we keep the fullBody as false, which means we are only calling
 api.snippet. This jsonData_variable.snippet calles a small portion of the email which is helpful
 for ensuring OTP. But to get reset link, we need jsonData_variable.payload.

*/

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

/*
 This getfullBody function pass payload as any and returns string
*/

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