import puppeteer from 'puppeteer';

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();

    // Assumes the dev server is running on port 5173
    try {
        await page.goto('http://localhost:5173', {
            waitUntil: 'networkidle0',
        });

        // Add some print-specific styles or hide elements if needed
        await page.addStyleTag({
            content: `
        nav, footer, #contact, .no-print { display: none !important; }
        body { background: white; color: black; }
        @page { margin: 20px; }
      `
        });

        await page.pdf({
            path: 'public/resume.pdf',
            format: 'A4',
            printBackground: true,
            margin: {
                top: '20px',
                right: '20px',
                bottom: '20px',
                left: '20px'
            }
        });

        console.log('PDF generated successfully at public/resume.pdf');
    } catch (error) {
        console.error('Error generating PDF:', error);
    } finally {
        await browser.close();
    }
})();
