import { Locator, Page } from "@playwright/test";
import { readJsonData } from "../utils/utils";
import { readGmail } from "../services/Gmail_Service";

export class Login{
     private readonly txtEmail:Locator
     private readonly txtPass:Locator
     private readonly btnLogin:Locator
     private readonly linkForgetPass:Locator
     private readonly txtOtp:Locator
     private readonly btnVerifyOtp:Locator
     private readonly linkRegisterUser:Locator

    constructor(private page:Page)
    {
        this.txtEmail=page.getByRole("textbox",{name:"Email or Phone Number"})
        this.txtPass=page.getByRole("textbox",{name:"Password"})
        this.btnLogin=page.getByRole("button",{name:"Login →"})
        this.linkForgetPass=page.getByText('Forgot password?')
        this.txtOtp=page.getByRole("textbox",{name:"Enter 4-Digit OTP"})
        this.btnVerifyOtp=page.getByRole("button",{name:"Verify OTP →"})
        this.linkRegisterUser=page.getByText("Sign Up Free")

    }

    async doAdminLogin()
    {  
        const adminEmail=process.env.adminEmail
        const adminPass=process.env.adminPass

        if(!adminEmail||!adminPass)
        {
            throw new Error("No Admin email or password is saved in env")
        }

        await this.txtEmail.fill(adminEmail)
        await this.txtPass.fill(adminPass)
        await this.btnLogin.click();

    }

    async doSysetmLogin()
    {
        const systemEmail=process.env.systemEmail
        const systemPass=process.env.systemPass

        if(!systemEmail||!systemPass)
        {
            throw new Error("No system username or password found")
        }
        await this.txtEmail.fill(systemEmail)
        await this.txtPass.fill(systemPass)
        await this.btnLogin.click()

    }

    async doUserLogin()             // This function is similar for customer login. To login as customer, just chnage readJsonData to readJsonDataCst
    {
        const userName=readJsonData().Email
        const userPass=readJsonData().Password

        if(!userName ||!userPass)
        {
            throw new Error("No username or password found")
        }

        await this.txtEmail.fill(userName)
        await this.txtPass.fill(userPass)
        await this.btnLogin.click()

        await this.page.waitForTimeout(5000)
        const latestEmail=await readGmail()
        const otp=latestEmail.match(/login is:\s*(\d{4,6})\b/i)?.[1]
        await this.verifyOtp(otp)
    }


    async verifyOtp(otp:string)
    {
        await this.txtOtp.fill(otp)
        await this.btnVerifyOtp.click()
    }

    async clickUserReg()
    {
        await this.linkRegisterUser.click();
    }
    
    async forgetPassword()
    {
        await this.linkForgetPass.click()
    }






             

}