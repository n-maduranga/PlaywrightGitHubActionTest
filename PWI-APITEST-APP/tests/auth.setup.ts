import {test as setup} from '@playwright/test'
import user from '../.auth/user.json';
import fs from 'fs';

const authfile = '.auth/user.json';

setup('authentication',async({page,request})=>{
  // await page.goto('https://angular.realworld.io/');
  
  // await page.getByText('Sign in').click();
  // await page.getByRole('textbox',{name:'Email'}).fill('');
  // await page.getByRole('textbox',{name:'Password'}).fill('');
  // await page.getByRole('button').click();

  // await page.waitForResponse('https://angular.realworld.io/api/tags')

 // await page.context().storageState({path: authfile});

 //instead of this api use for generate the tocken
  const response = await request.post('https://conduit.productionready.io/api/users/login',{
      data: {
        "user": {"email": "newuser@yopmail.com", "password": "abc123"}
      }
    })
    const responseBody = await response.json();
    const accessTocken = responseBody.user.tocken;
    user.origins[0].localStorage[0].value = accessTocken;
    fs.writeFileSync(authfile,JSON.stringify(user));
    //reuse accessTocken
    process.env['ACCESS_TOCKEN'] = accessTocken



})