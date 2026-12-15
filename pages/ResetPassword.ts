import { Locator, Page } from "@playwright/test";


export class ResetPass{

    private readonly txtNewPass:Locator
    private readonly txtConfirmPass:Locator
    private readonly btnResetPass:Locator

    
    constructor(private page:Page)
    {
        this.page=page
        this.txtNewPass=page.getByRole("textbox",{name:"New Password", exact:true})
        this.txtConfirmPass=page.getByRole("textbox",{name:"Confirm New Password"})
        this.btnResetPass=page.getByRole("button",{name:"Reset Password →"})
    }

    async resetPass(newPass: string)
    {
        await this.txtNewPass.fill(newPass)
        await this.txtConfirmPass.fill(newPass)
        await this.btnResetPass.click()

    }
}