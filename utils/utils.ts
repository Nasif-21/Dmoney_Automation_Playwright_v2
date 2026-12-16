import { Page } from "@playwright/test";
import fs, { existsSync } from "fs"
import path from "path";
import { UserModel } from "../model/userModel";
import { readGmail } from "../services/Gmail_Service";

//Define the file directory of json with folder.
const auth_file=path.resolve(__dirname,"../resources/localstorage.json")
const user_file_path=path.resolve(__dirname,"../resources/userList.json")
const customer_file_path=path.resolve(__dirname,"../resources/customerList.json")
const statement_file_path=path.resolve(__dirname,"../resources")

export function generateRandomNumber(min:number, max:number):number
{
    const randomNum=Math.random()*(max-min)+min;
    return Math.floor(randomNum)

}



//Getting token from the localstorage and push inside browser
function getAuth(): string |undefined
{
    if(!fs.existsSync(auth_file))
    return undefined

    const data= JSON.parse(fs.readFileSync(auth_file,"utf-8"));
    return data.token
}

export async function injectAuth(page:Page,storageKey="token"): Promise<void>
{
    const token=getAuth()
    if(!token)
    {
        throw new Error(`No Auth Token was found or token was expire in ${auth_file}. Run login first`)
    }

    await page.addInitScript(
        ({key,value})=>{
            window.localStorage.setItem(key,value)
        },
        {key:storageKey,value:token}
    )
}

// In this function, after login, we will hunt down token inside browser Local Storage
// Then write down token into our json file. 
// If the localstorage.json file doesn't exist, it will create one
// So, in coding, first we solve the issue of missing file
// Then write token inside json
export async function setAuth(page:Page, storageKey="token"):Promise<string>
{
    await page.waitForFunction((key)=>!!localStorage.getItem(key),storageKey)
    const token=await page.evaluate((key)=>localStorage.getItem(key),storageKey)

    if(!token)
    {
        throw new Error(`No ${storageKey} found in localStorage`)

    }

    fs.mkdirSync(path.dirname(auth_file),{recursive:true})
    fs.writeFileSync(auth_file,JSON.stringify({token},null,2))
    return token
}

export function saveJsonData(jsonObject:object):void
{
    if(!fs.existsSync(user_file_path))
        throw new Error("No json file was found, create one inside resources folder")
        //return undefined

    const fileContent=fs.readFileSync(user_file_path,'utf-8')
    const jsonArray:object[]=JSON.parse(fileContent)
    jsonArray.push(jsonObject)
    fs.writeFileSync(user_file_path,JSON.stringify(jsonArray),'utf-8')
}

export function readJsonData():UserModel
{
    if(!fs.readFileSync(user_file_path))
        throw new Error("File not found, make a new json file inside resources folder")
    
    const fileContent=fs.readFileSync(user_file_path,'utf-8')
    const jsonArray=JSON.parse(fileContent)
    return jsonArray[jsonArray.length-1]
}

export function saveJsonDataCst(jsonObject:object):void
{
    if(!fs.existsSync(customer_file_path))
        throw new Error("No json file was found, create one inside resources folder")
        //return undefined

    const fileContent=fs.readFileSync(customer_file_path,'utf-8')
    const jsonArray:object[]=JSON.parse(fileContent)
    jsonArray.push(jsonObject)
    fs.writeFileSync(customer_file_path,JSON.stringify(jsonArray),'utf-8')
}

export function readJsonDataCst():UserModel
{
    if(!fs.existsSync(customer_file_path))
        throw new Error("File not found, make a new json file inside resources folder")
    
    const fileContent=fs.readFileSync(customer_file_path,'utf-8')
    const jsonArray=JSON.parse(fileContent)
    return jsonArray[jsonArray.length-1]
}

export async function getPasswordResetLinkFromGmail(): Promise<string>
{
    const latestMail=await readGmail(true)
    //console.log(latestMail)
    const resetLink=await latestMail.match(/https:\/\/dmoneyportal\.roadtocareer\.net\/reset-password\?token=[A-Za-z0-9_-]+/)
    
    if(!resetLink)
    {
        throw new Error("No reset link was found or token got expired")
    }
     return resetLink[0] 

}

export async function updatePasswordJson(newPassword:string): Promise<void>
{
    if(!fs.existsSync(user_file_path)){
        throw new Error("No json file was found, create one for update")
    }

    const fileContent=fs.readFileSync(user_file_path,'utf-8')
    const jsonArray=JSON.parse(fileContent)

    jsonArray[jsonArray.length-1].Password=newPassword
    fs.writeFileSync(user_file_path,JSON.stringify(jsonArray,null,2),'utf-8')



}

function toCsvField(value:string):string
{
    return `"${(value ?? "").replace(/"/g,'""')}"`
}
export function writeCsv(fileName:string,head:string[],data:string[][]):void
{
    if(head.length===0)
        throw new Error("Table head is empty, nothing to write")

    if(!fs.existsSync(statement_file_path))
        fs.mkdirSync(statement_file_path,{recursive:true})

    const lines:string[]=[]
    lines.push(head.map(toCsvField).join(","))
    for(const row of data)
        lines.push(row.map(toCsvField).join(","))

    const filePath=path.join(statement_file_path,fileName)
    fs.writeFileSync(filePath,lines.join("\n"),'utf-8')
}