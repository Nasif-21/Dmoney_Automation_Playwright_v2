# <div align=center>DMoney Automation using playwright Version 2.0</div>
## Project Overview:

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
