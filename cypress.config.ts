import {defineConfig} from 'cypress';
export default defineConfig({
  video:true,
  e2e:{baseUrl:'http://127.0.0.1:4173',specPattern:'*.cy.ts',supportFile:false,testIsolation:true},
  viewportWidth:1280,viewportHeight:800
});
