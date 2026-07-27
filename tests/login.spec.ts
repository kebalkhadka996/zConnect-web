import {test,expect} from '@playwright/test'
import { LoginPage } from '../pages/LoginPage';


test.describe('Login Flow Test',()=>{
    let loginPage: LoginPage;
    

    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        await loginPage.gotTo();

    });

    test('Sucessfull Login validation with groupcode with username and password',async({page})=>{
        // Step 1 Enter Group code 
        await loginPage.enterGroupCode(process.env.GROUP_CODE || '');
        console.log('After Group Code:', page.url());

        // Step 2 Accept Disclaimer 
        await loginPage.acceptTermsAndPrivacy();
          console.log('After Terms/Privacy:', page.url());


        // step 3 Enter username and password 

        await loginPage.login(
            process.env.APP_USERNAME || '',
            process.env.PASSWORD || '',
        )
        console.log('After Login click:', page.url());

        //Step 4: Verify successful navigation to home page 
        // Since after login, member is directed to homepage 
        await page.waitForTimeout(3000); // temporary - just to see what happens after a pause
        console.log('After waiting 3s:', page.url());

        //screenshot 
        await page.screenshot({ path: 'debug-after-wait.png', fullPage: true });
       await expect(page).toHaveURL(/home/);

    })
})