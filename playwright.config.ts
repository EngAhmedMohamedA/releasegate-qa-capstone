import { defineConfig } from '@playwright/test';
export default defineConfig({testDir:'./tests',fullyParallel:true,retries:0,globalSetup:'./tests/global-setup.ts',reporter:[['list'],['html',{outputFolder:'playwright-report',open:'never'}]],use:{baseURL:'http://127.0.0.1:4317',trace:'retain-on-failure',screenshot:'only-on-failure'}});
