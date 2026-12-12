import { Locator,Page } from "@playwright/test";
import { getPasswordResetLinkFromGmail, readJsonData } from "../utils/utils";

export class ForgetPassword{

    private readonly emailtxtBox:Locator
    private readonly btnSendResetLink:Locator

    constructor(private page:Page){
    this.emailtxtBox=page.getByRole("textbox",{name:"Email or Phone Number"})
    this.btnSendResetLink=page.getByRole("button",{name:"Send Reset Link →"})
    }

    async getResetLink()
    {
        await this.emailtxtBox.fill(readJsonData().Email)
        await this.btnSendResetLink.click()
        const getLink=await getPasswordResetLinkFromGmail()
        await this.page.goto(getLink)
    }
}
