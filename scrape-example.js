const puppeteer = require('puppeteer');

(async () => {
  try {
    // Launch browser
    const browser = await puppeteer.launch({
      headless: true
    });
    
    // Create new page
    const page = await browser.newPage();
    
    // Navigate to example.com
    await page.goto('https://example.com', {
      waitUntil: 'networkidle0'
    });
    
    // Extract page title
    const pageTitle = await page.title();
    
    // Extract first paragraph text
    const firstParagraph = await page.evaluate(() => {
      const paragraph = document.querySelector('p');
      return paragraph ? paragraph.textContent.trim() : null;
    });
    
    // Display results
    console.log('Page Title:', pageTitle);
    console.log('First Paragraph:', firstParagraph);
    
    // Close browser
    await browser.close();
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
})();

// Made with Bob
