import { Page,Locator, expect } from "@playwright/test";
import { Dashboard } from "../Dashboard";
import { readJsonData, readJsonDataCst } from "../../utils/utils";

export class UserList extends Dashboard{

     private readonly userTable:Locator
     private readonly rows:Locator 
     private readonly editbtn:Locator
     private readonly backbtn:Locator
     private readonly btnSave:Locator
     private readonly btncnl:Locator
     private readonly statusCombo:Locator
     private readonly statusOptAct:Locator
     private readonly statusOptPend:Locator
     private readonly statusOptSus:Locator


    constructor(page:Page)
    {
        super(page)
        this.userTable=page.locator("table")
        this.rows=this.userTable.locator("tbody tr")
        this.editbtn=page.getByRole("button",{name:"Edit User"})
        this.backbtn=page.getByRole("button",{name:"Back to User List"})
        this.btnSave=page.getByRole("button",{name:"Save Changes"})
        this.btncnl=page.getByRole("button",{name:"Cancel"})
        this.statusCombo=page.getByRole("combobox").filter({hasText:/^(Pending|Active|Suspended)$/})
        this.statusOptAct=page.getByRole("option",{name:"Active"})
        this.statusOptPend=page.getByRole("option",{name:"Pending"})
        this.statusOptSus=page.getByRole("option",{name:"Suspended"})


    }

    // Returning the current user row name, so that, I don't have to repeat myself for 
    // same user logic multiple times

    private async getCurrentUser():Promise<Locator>
    {
        const userList=readJsonData()
        const tableRow=this.rows.filter({
            hasText:userList.Email
        })
        
        await expect(tableRow).toBeVisible({
        timeout: 10000
        });

        await expect(tableRow).toHaveCount(1)

        return tableRow
    }
    
    
    async checkUserCreateStatus()
    {  
        const status=await this.getCurrentUser()
        await expect(status).toContainText("PENDING")

    }

    //Go to the user I need to update
    //Click on view from table
    //Click on edit
    // Make status Pending to Active
    //Click save

    async activeUserStatus()
    {
        const selectUser=await this.getCurrentUser()
        
        await selectUser.getByRole("button",{name:"VIEW"}).click()
        
        await this.editbtn.click();
        
        await this.statusCombo.click()
        await expect(this.statusOptAct).toBeVisible()
        await this.statusOptAct.click()
         const [response] = await Promise.all([
        this.page.waitForResponse(
            res => res.request().method() !== 'GET' && res.status() < 400,
            { timeout: 15000 }
        ),
        this.btnSave.click()
    ])

    await this.backbtn.click()

    }

       async checkUserActiveStatus()
    {  
        const row = await this.getCurrentUser()
    // Give the list time to refresh, and reload if it's still stale
    await expect(async () => {
        await this.page.reload()
        const r = await this.getCurrentUser()
        await expect(r).toContainText("ACTIVE", { timeout: 2000 })
    }).toPass({ timeout: 20000 })

    }

 private async getCurrentUserCst():Promise<Locator>
    {
        const userList=readJsonDataCst()
        const tableRow=this.rows.filter({
            hasText:userList.Email
        })
        
        await expect(tableRow).toBeVisible({
        timeout: 10000
        });

        await expect(tableRow).toHaveCount(1)

        return tableRow
    }
    
    
    async checkUserCreateStatuCst()
    {  
        const status=await this.getCurrentUserCst()
        await expect(status).toContainText("PENDING")

    }

    //Go to the user I need to update
    //Click on view from table
    //Click on edit
    // Make status Pending to Active
    //Click save

    async activeUserStatusCst()
    {
        const selectUser=await this.getCurrentUserCst()
        
        await selectUser.getByRole("button",{name:"VIEW"}).click()
        
        await this.editbtn.click();
        
        await this.statusCombo.click()
        await expect(this.statusOptAct).toBeVisible()
        await this.statusOptAct.click()
         const [response] = await Promise.all([
        this.page.waitForResponse(
            res => res.request().method() !== 'GET' && res.status() < 400,
            { timeout: 15000 }
        ),
        this.btnSave.click()
    ])

    await this.backbtn.click()

    }

       async checkUserActiveStatusCst()
    {  
        const row = await this.getCurrentUserCst()
    // Give the list time to refresh, and reload if it's still stale
    await expect(async () => {
        await this.page.reload()
        const r = await this.getCurrentUserCst()
        await expect(r).toContainText("ACTIVE", { timeout: 2000 })
    }).toPass({ timeout: 20000 })

    }

    
}