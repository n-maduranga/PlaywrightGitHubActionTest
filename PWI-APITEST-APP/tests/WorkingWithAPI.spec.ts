import { test, expect } from '@playwright/test';
import tags from '../test-data/tags.json';

test.beforeEach(async({page})=>{
  await page.route("*/**/api/tags",async route =>{
    await route.fulfill({
      body: JSON.stringify(tags)
    })
  })

  // await page.route('*/**/api/articles*',async route=>{
  //   const response = await route.fetch();
  //   const responseBody = await response.json();
  //   responseBody.articles[0].title = "This is a test title";
  //   responseBody.articles[0].description = "This is a description";

  //   await route.fulfill({
  //     body :JSON.stringify(responseBody)
  //   })
  // })

  await page.goto('https://angular.realworld.io/');
  // //Login to application - without login can't delete created articles
  // await page.getByText('Sign in').click();
  // await page.getByRole('textbox',{name:'Email'}).fill('');
  // await page.getByRole('textbox',{name:'Password'}).fill('');
  // await page.getByRole('button').click(); // will getting from auth file
})

test('has title', async ({ page }) => {
  
  // Expect a title "to contain" a substring.
  await expect(page.locator(".navbar-brand")).toHaveText("conduit");
  await expect(page.locator('app-article-list h1').first()).toContainText('This is a test title');
  await expect(page.locator('app-article-list p').first()).toContainText('This is a description');
});

test('delete article',async({page,request})=>{
     //Create article
    const articleResponse = await request.post('https://conduit.productionready.io/api/users/login',{
      data: {
        "article": {"taglist": [],"title":"this is title","description":"This is test desc","body":"This is testbody"}
      }
    })
    expect(articleResponse.status()).toEqual(201);
    //Delete article
    await page.getByText('Global Feed').click();
    await page.getByText('This is a test title').click();
    await page.getByRole('button',{name:'Delete article'}).click();

    //Assertion after delete
    await expect(page.locator('app-article-list h1').first()).not.toContainText('This is a test title');

})

test('create and delete article',async({page,request})=>{

await page.getByText('New Article').click();
await page.getByRole('textbox',{name:'Article Title'}).fill("Playwright is awesome");
await page.getByRole('textbox',{name:'What\'s this article about?'}).fill("Playwright is awesome");
await page.getByRole('textbox',{name:'Write your article (in markdown)'}).fill("we like to use playwright for automation");
await page.getByRole('button',{name:'Publish Article'}).click();

const articleResponse = await page.waitForResponse('https://angular.realworld.io/api/articles/');
const articleReponseBody = await articleResponse.json();
const slugid = articleReponseBody.article.slug;

 await expect(page.locator('.article-page h1')).toContainText('Playwright is awesome');

 await page.getByText('Home').click();
 await page.getByText('Global Feed').click(); 
 await expect(page.locator('app-article-list h1').first()).toContainText('Playwright is awesome'); 
 const DeleteArticleSectionResponse = await request.delete(`https://angular.realworld.io/api/articles/${slugid}`)
 expect(DeleteArticleSectionResponse.status()).toEqual(204)
})

