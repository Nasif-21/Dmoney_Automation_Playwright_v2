import { request } from "@playwright/test";
import * as dotenv from "dotenv"
dotenv.config()

let lastseenId=""; //remember the last ID we returned


async function gmailApi()
{
  return request.newContext({
    baseURL:"https://gmail.googleapis.com",
        extraHTTPHeaders:{
            "Authorization" : `Bearer ${process.env.gmail_access_token}`
        },
  });
}

async function fetchId(timeout = 60000): Promise<string> {
  const api = await gmailApi();
  const deadline = Date.now() + timeout;
  try {
    while (Date.now() < deadline) {
      const res = await api.get("/gmail/v1/users/me/messages", {
        params: { maxResults: 1 },
      });
      const data = await res.json();
      const id = data.messages?.[0]?.id;
      if (id && id !== lastseenId) return id;
      await new Promise(r => setTimeout(r, 3000));
    }
    throw new Error("No new email arrived in time");
  } finally {
    await api.dispose();
  }
}

export async function markCurrentEmailAsSeen() {
  const api = await gmailApi();
  const res = await api.get("/gmail/v1/users/me/messages", { params: { maxResults: 1 } });
  const data = await res.json();
  lastseenId = data.messages?.[0]?.id ?? "";
  await api.dispose();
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
      lastseenId=emailId;

    const api =await gmailApi()
    try {
    const res = await api.get("/gmail/v1/users/me/messages/" + emailId);
    const json = await res.json();
    return fullBody ? getfullBody(json.payload) : json.snippet;
  } finally {
    await api.dispose();
  }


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