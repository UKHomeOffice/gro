import { expect } from '@playwright/test';
import { createBdd } from 'playwright-bdd';
import { test } from '../fixture/fixtures';
import { ConstantsLib as c } from '../utility-helper/constants-lib';
import { basePage } from '../pages/base-page';

const { When, Then } = createBdd(test);


Then('the {string} page should have no accessibility violations', async ({ pages }, arg: string) => {
  await pages.basePage.assertAccessibility();
});

When('I continue from the {string} page', async ({ pages }, page: string) => {
  switch (page.toLowerCase()) {
    case "make a report":
      break;
   
    default:
      throw new Error(`Invalid scenario: ${page}`);
  }
});
