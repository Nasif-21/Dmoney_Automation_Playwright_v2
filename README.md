# <div align=center>DMoney Automation using playwright Version 2.0</div>
## Project Overview:
An end-to-end test automation project built with Playwright to validate the core functionalities of the DMoney Portal. The automation covers the complete Agent journey, including user registration, account activation, fund deposits, balance verification, password reset, and transaction history validation. It also extracts Self Statement data and exports it into a date-based CSV file.
The project demonstrates practical skills in UI automation, functional testing, test validation, and automated data extraction.

## Application under testing:
DMoney Portal: https://dmoneyportal.roadtocareer.net

## What's new:
* Reusable component object model to use common component across the page
* Page files are more organized and well maintained
* Enhance functions and business logics
* Marking every tests with header and details
* Using industry grade locator identifier inside page classes
* Made locators fully private, so that it cannot be accessed from outside the class
* Secure business logic for maintaining script integrity
* Developed timeout logic for UI based action
* Developed API timeout issues and use custom timeout where functions are fully API dependent, not UI

## Project Details:
This project focuses on automating an end-to-end user journey of the DMoney Portal using Playwright. It simulates real-world digital financial operations, including user registration, account activation, fund deposits, balance verification, password reset, and transaction history validation.The automation starts by registering a new user with the Agent role. An Admin account is then used to activate the newly registered Agent, followed by a System account that deposits an initial balance of 2,000 Tk. The Agent subsequently logs in, verifies the available balance, and transfers 500 Tk to an existing Customer.
The project also validates account security by resetting the Agent's password, ensuring the old password no longer works, and confirming successful login with the new password.
Finally, the automation navigates to the Self Statement section, extracts the available transaction records, and exports the collected data into a date-based CSV file.
### Key Features
- User Registration: Automatically registers a new user with the Agent role.
- Account Activation: Verifies the Agent's initial inactive status and activates the account through Admin.
- Fund Management: Deposits 2,000 Tk into the Agent account using the System account.
- Transaction Validation: Transfers 500 Tk from the Agent to an existing Customer and verifies transaction completion.
- Balance Verification: Validates account balances before and after transactions.
- Password Management: Resets the Agent password and verifies old and new password authentication.
- Transaction History: Extracts transaction records from the Self Statement section.
- CSV Reporting: Exports Self Statement data into a CSV file using the current date in the filename.

### Automation Architecture
* Page Object Model (POM): Implemented to organize individual application pages, maintaining page-specific locators and actions in separate classes.
* Component Object Model (COM): Implemented for reusable UI components, particularly the Dashboard and common Navigation Bar functionalities, reducing code duplication across multiple pages.
* Reusable Functions: Common operations such as login, logout, navigation, and frequently used UI interactions are managed through reusable methods.
* End-to-End Workflow: Covers the complete Agent lifecycle, from registration and account activation to financial transactions and password management.
* Dynamic Data Handling: Generates unique user information to ensure independent and consistent test execution.
* Data Extraction & CSV Export: Extracts Self Statement records and generates a dynamically named CSV file.
* Test Assertions: Validates account status, transaction records, balance updates, authentication, and other critical business functionalities.

### Framework Structure
The framework separates responsibilities into different layers:
* Test Layer: Test scenarios, workflow execution, and assertions.
* Page Layer: Individual application page structures, locators, and actions.
* Component Layer: Shared dashboard, navigation bar, and reusable UI components.
* Utility Layer: Common helper functions, test data management, and CSV generation.
This approach makes the automation framework scalable, organized, and easier to maintain while minimizing redundant code.
  
## Technology stack:
* Typescript
* Page Object Model (POM) for file structure
* Component Object Model (COM) for reusable component structure 
* JSON
* Dotenv
* Faker
* GMail API
* Allure Reporting

## How to run in local machine:
* To copy project to your local machine, go to the folder you want to make copy of this project into your local machine and open terminal or in tab write ```cmd```
* In terminal, copy this prompt: ```git clone https://github.com/Nasif-21/Dmoney_Automation_Playwright_v2 ```
* After getting full clone of the project, make sure to create an ``.env`` file under utils folder. Copy the data from ```.env.config``` and replace with your credentials.
* <b>DO NOT PUSH ```.env``` FILE INTO YOUR GITHUB. IT CONTAINS SENSITIVE DATA. </b> 
* To run the automation, simply write ```npm run test``` in terminal to get full script running
* To run suite, simply write in terminal ```npm run regression``` for regression suite and ```npm run smoke``` for smoke suite
* Please create ``localstorage.json``. If you want to make your own test data, in resources file, create ``userList.json`` and ``customerList.json`` to store test data.

## Report generation:
### For playwright built-in report:
* Type ```npx playwright show report``` in your code editor terminal
  
### For allure result:
* In terminal, run ```npm install --save-dev allure```
* Then ```npm install --save-dev @playwright/test allure-playwright```
* In your ``playwright.config.ts`` file, under reporter, write this:``` ['html'], ['allure-playwright',{outputFolder:'allure-results'}]],```
* To run allure report, type in terminal ```npx allure serve allure-results```

## Screenshot and recording:

### Playwright report screenshot
<img width="1911" height="912" alt="image" src="https://github.com/user-attachments/assets/67e31bd1-a4bf-4b33-aadb-83ce77bc8ba8" />

### Allure report screenshot
<img width="1257" height="908" alt="image" src="https://github.com/user-attachments/assets/0829789c-8f77-44ce-8415-8320c5936800" />
<img width="498" height="917" alt="image" src="https://github.com/user-attachments/assets/305f7bec-396b-4198-863a-5ea8a8f9ae18" />
<img width="1917" height="922" alt="image" src="https://github.com/user-attachments/assets/bf683dfb-50de-4709-bb74-57e8022f18e9" />


### Project video:
https://github.com/user-attachments/assets/5e23dc44-a44f-47a8-9ffe-2192a9c754e8

## Future development plans:
* Add a CI-CD pipeline for seamless intregration
* Create a skill file for AI based testing
* Enhance functions and logics
* Make the script for robust and free from any flakyness
