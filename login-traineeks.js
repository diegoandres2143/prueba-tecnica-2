const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');
const axios = require('axios');

(async () => {
  const browser = await puppeteer.launch({ headless: false }); // headless: false para ver el navegador

  const page = await browser.newPage();

  // Intercepta script2.js y sirve la versión local modificada
  await page.setRequestInterception(true);
  page.on('request', request => {
    if (request.url().includes('script2.js')) {
      const fs = require('fs');
      // Usar la copia local de script20.js en el directorio del demo si existe
      const localScriptPath = path.resolve(__dirname, './script2.js');
      const scriptContent = fs.readFileSync(localScriptPath, 'utf8');
      request.respond({
        status: 200,
        contentType: 'application/javascript',
        body: scriptContent
      });
    } else {
      request.continue();
    }
  });

  await page.goto('https://portal.traineeks.com/', { waitUntil: 'networkidle2' });

  // Espera a que el formulario de login esté visible

  // Espera a que el formulario de login esté visible
  await page.waitForSelector('#formLogin');

  // Rellena el correo y la contraseña usando los selectores correctos
  // Credenciales embebidas (demo)
  await page.type('input[name="email"]', 'diegoandres2143@gmail.com');
  await page.type('input[name="pass"]', '12345678');

  // Haz clic en el botón de login
  await page.click('#formLogin input[type="submit"]');

  // Espera a que la navegación termine tras el login
  await page.waitForNavigation({ waitUntil: 'networkidle2' });

})();
