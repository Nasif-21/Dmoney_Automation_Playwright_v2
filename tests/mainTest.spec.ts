import { test, expect, Page, BrowserContext } from '@playwright/test';
import { faker, Faker } from '@faker-js/faker';
import { HomePage } from '../pages/HomePage';
import { Login } from '../pages/Login';
import { generateRandomNumber, injectAuth, saveJsonData, saveJsonDataCst, setAuth } from '../utils/utils';
import { Dashboard } from '../pages/Dashboard';
import { AdminDashBoard } from '../pages/Admin-Pages/AdminDashBoard';
import { CreateUser } from '../pages/Admin-Pages/CreateUser';
import { UserList } from '../pages/Admin-Pages/UserList';
import { UserModel } from '../model/userModel';
import { AgentDashBoard } from '../pages/Agent-Pages/AgentDashBoard';
import { CashIn } from '../pages/Agent-Pages/CashIn';
import { readGmail } from '../services/Gmail_Service';
import { UserReg } from '../pages/UserRegistrationPage';

test.describe.serial("Full Dmoney app automation",()=>{

    let page:Page;
    let browserContext:BrowserContext;

    test.beforeAll(async({browser})=>{
        browserContext=await browser.newContext();
        page=await browserContext.newPage();

    });

    test.afterAll(async()=>{
        //await page.close();
    })

    test.fixme('Go to homepage and do successful admin login',{tag:[`@smoke`, `@regression`]},async({})=>{
        test.info().annotations.push({
            type:'Note',
            description:'Visit website and do successful admin login',
        })
        await page.goto("/");
        const homePage=new HomePage(page);
        const dashboard=new Dashboard(page);
        const login=new Login(page)
        

        await homePage.clickLogin();
        
        await login.doAdminLogin();
        await page.waitForLoadState();

        const dashBoardTitleString=await dashboard.getTitleText()
        await expect(dashBoardTitleString).toBe('Admin');
        await setAuth(page,"token");
        //await page.pause();   
        
    })

     test.fixme('Creating Agent successfully and status check ',{tag:[`@smoke`,`@regression`]},async({})=>{
        test.info().annotations.push({
             type:'Note',
             description:'Creating an agent from admin account and check status',
         })

         const adminDashBoard=new AdminDashBoard(page)
         const createUser=new CreateUser(page)
         

        await adminDashBoard.goCreateUser() 
        await page.waitForLoadState()
         const userModel:UserModel={
            Name:faker.person.fullName(),
            Email:`skfamily0304+${generateRandomNumber(100,999)}@gmail.com`,
            Password:"1234",
            Phone_Number:`01${generateRandomNumber(100000000,999999999)}`,
            NID:`${generateRandomNumber(1000000,9999999)}`,
            
         }
        
         await createUser.createNewAgentUser(userModel);
         saveJsonData(userModel)
         await page.waitForLoadState()
         await expect(page).toHaveURL("https://dmoneyportal.roadtocareer.net/admin/users")
        
        const userList=new UserList(page)
        await page.waitForLoadState()
        await userList.checkUserCreateStatus()
        await page.waitForLoadState()
         
         
         //await page.pause();

        
        
        
     })

    test.fixme('Check user status active',{tag:[`@smoke`,`@regression`]},async({})=>{
        test.info().annotations.push({
            type:'Note',
            description:'Update user status to active',
        })
        const userList=new UserList(page)
        
        await userList.activeUserStatus()
        
        await userList.checkUserActiveStatus()
        
        await userList.doLogout()
        //await page.pause()
        
        
    })

    test.fixme('System login and deposit money to current agent',{tag:[`@smoke`,`@regression`]},async({})=>{
        test.info().annotations.push({
            type:'Note',
            description:'Log in using system credencials and deposit to the recent agent',
        })

        const login=new Login(page);
        await login.doSysetmLogin();
        await setAuth(page,"token")

        const systemDashboard=new AgentDashBoard(page)
        await systemDashboard.goCashIn()

        const cashIn=new CashIn(page)
        await cashIn.doDeposit()

       // await page.pause()
           
    })

    test.fixme('Log in to agent user account and check balance',{tag:[`@smoke`,`@regression`]},async({})=>{
        test.info().annotations.push({
            type:'Note',
            description:'Log in as agent account and check its balance ',
        })
        await page.goto("https://dmoneyportal.roadtocareer.net/login")
        const login=new Login(page)
        await login.doUserLogin()
        await page.waitForTimeout(5000)
        const latestMail=await readGmail() 
        const otp=latestMail.match(/login is:\s*(\d{4,6})\b/i)?.[1]
        await login.verifyOtp(otp);
        await page.pause()
        const balance:string="৳ 2000.00";
        const dashboard=new Dashboard(page);
        expect(await dashboard.getBalance()).toBe(balance)
        await dashboard.doLogout();
        
        
    })

    test('Create an user and deposit money',{tag:[`@smoke`,`@regression`]},async({})=>{
        test.info().annotations.push({
            type:'Note',
            description:'Create an user and after activation, send 500 taka from agent account',
        })

        // Creating user from registration page 
        await page.goto("https://dmoneyportal.roadtocareer.net/login")
        const login=new Login(page)
        await login.clickUserReg();

        const userModel:UserModel={
            Name:faker.person.fullName(),
            Email:`skfamily0304+${generateRandomNumber(100,999)}@gmail.com`,
            Password:"1234",
            Phone_Number:`01${generateRandomNumber(100000000,999999999)}`,
            NID:`${generateRandomNumber(1000000,9999999)}`,
            
         }
         const userReg=new UserReg(page)
         await userReg.createUserAccount(userModel)
         saveJsonDataCst(userModel)                       //Save user data into json file

         // Do admin login and active the user and logout
         await login.doAdminLogin();
         const adminDashBoard=new AdminDashBoard(page)
         await adminDashBoard.goUserList()
         const userList=new UserList(page)
         await userList.activeUserStatusCst()
         await userList.doLogout()

         // Go to agent account

         await login.doUserLogin();
         await page.waitForTimeout(5000)
         const latestMail=await readGmail() 
         const otp=latestMail.match(/login is:\s*(\d{4,6})\b/i)?.[1]
         await login.verifyOtp(otp)

         // Deposit 500 taka to agent account

         const agent=new AgentDashBoard(page)
         await agent.goCashIn()
         const cashin=new CashIn(page)
         const previous_balance=await agent.getBalance() //Whatever it is
         await cashin.doDepositCst()
         await agent.goselfStatement()
         const current_balance=await agent.getBalance();
         const agent_deposit=process.env.customer_balance_load;
         expect(current_balance).toBe(500)
         // Need to do balance check after transaction
         // Remaining is do logout, change password and try login
         await page.pause()

        
    })



})

  /*  test('Go to homepage and do login',{tag:[`@smoke`,`@regression`]},async({})=>{
        test.info().annotations.push({
            type:'Note',
            description:'Visit website and test the login page redirection',
        })

        
        
        
    })
        */

    //For checking balance inside a profile
    //  const balance=await dashboard.getBalance()
        //  console.log(balance)        