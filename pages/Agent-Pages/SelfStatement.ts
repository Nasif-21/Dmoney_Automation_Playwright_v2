import { Page,Locator, expect } from "@playwright/test";
import { Dashboard } from "../Dashboard";


export class SelfStatement extends Dashboard{
    private readonly btnResetToday:Locator
    private readonly fromDate:Locator
    private readonly toDate:Locator
    private readonly tableHead:Locator
    private readonly tableRow:Locator
    // private readonly date:Locator
    // private readonly month:Locator
    // private readonly year:Locator

    constructor(page:Page)
    {
        super(page)
        this.toDate=page.locator('input[type="date"]').nth(1)
        this.fromDate=page.locator('input[type="date"]').nth(0)
        this.btnResetToday=page.getByRole("button",{name:"RESET TO TODAY"})
        
        //Getting all table locator
        const table=page.locator('table')
        this.tableHead=table.locator('thead th')
        this.tableRow=table.locator('tbody tr')
      

    }

    async setDate()
    {
        await this.fromDate.fill("2026-01-01")
    }

    async getTableHead():Promise<string[]>
    {
        await expect(this.tableHead.first()).toBeVisible()
        return await this.tableHead.allInnerTexts()
    }

    async getTableData(): Promise<string[][]>
    {
        await expect(this.tableRow.first()).toBeVisible()

        const rowCount=await this.tableRow.count()
        const data:string[][]=[]

        for(let i=0; i<rowCount;i++)
        {
            const cells=await this.tableRow.nth(i).locator('td').allInnerTexts()
            data.push(cells)
        }

        return data
    }

}