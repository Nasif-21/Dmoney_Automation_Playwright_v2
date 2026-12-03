import { Locator, Page } from "@playwright/test";
import { UserModel } from "../model/userModel";

export class UserReg
{
    private readonly txtFullName:Locator
    private readonly txtEmail:Locator
    private readonly password:Locator
    private readonly phoneNumber:Locator
    private readonly nid:Locator
    private readonly roleDropDown:Locator
    private readonly roleListBox:Locator
    private readonly btnCreateAccount:Locator


    constructor(private page: Page)
    {
        this.page=page
        this.txtFullName=page.getByRole("textbox",{name:"Name"})
        this.txtEmail=page.getByRole("textbox",{name:"Email"})
        this.password=page.getByRole("textbox",{name:"Password"})
        this.phoneNumber=page.getByRole("textbox",{name:"Phone Number"})
        this.nid=page.getByRole("textbox",{name:"NID"})
        this.roleDropDown=page.getByRole("combobox")
        this.roleListBox=page.getByRole("option")
        this.btnCreateAccount=page.getByRole("button",{name:"Create Account →"})
        

    }

    async createUserAccount(userModel:UserModel)
    {
        await this.txtFullName.fill(userModel.Name)
        await this.txtEmail.fill(userModel.Email)
        await this.password.fill(userModel.Password)
        await this.phoneNumber.fill(userModel.Phone_Number)
        await this.nid.fill(userModel.NID)
        await this.roleDropDown.click()
        await this.roleListBox.nth(0).click()
        await this.btnCreateAccount.click()
    }
}