const { chromium } = require('playwright');
const { spawn } = require('child_process');
const http = require('http');
const path = require('path');
const fs = require('fs');

const PORT = 3000;
const URL = `http://localhost:${PORT}`;
const OUTPUT_PATH = path.join(__dirname, '..', 'landing-page.png');

async function waitForServer(url, maxAttempts = 30) {
  for (let i = 0; i < maxAttempts; i++) {
    try {
      await new Promise((resolve, reject) => {
        const req = http.get(url, (res) => {
          if (res.statusCode === 200) {
            resolve();
          } else {
            reject(new Error(`Status: ${res.statusCode}`));
          }
        });
        req.on('error', reject);
        req.setTimeout(2000, () => {
          req.destroy();
          reject(new Error('Timeout'));
        });
      });
      console.log('✓ Server is ready!');
      return true;
    } catch (error) {
      // Server not ready yet
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    process.stdout.write('.');
  }
  return false;
}

async function generateImage() {
  console.log('Starting image generation...\n');
  
  // Start Next.js dev server
  console.log('Starting Next.js dev server...');
  const devServer = spawn('npm', ['run', 'dev'], {
    cwd: path.join(__dirname, '..'),
    stdio: 'pipe',
    shell: true
  });

  devServer.stdout.on('data', (data) => {
    const output = data.toString();
    if (output.includes('Ready in') || output.includes('Local:')) {
      // Server is starting
    }
  });

  devServer.stderr.on('data', (data) => {
    // Ignore stderr for now
  });

  try {
    // Wait for server to be ready
    console.log('Waiting for server to be ready');
    const serverReady = await waitForServer(URL);
    
    if (!serverReady) {
      throw new Error('Server failed to start within timeout period');
    }

    // Wait a bit more for full page load
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Launch browser and generate PDF
    console.log('\nGenerating PDF...');
    const browser = await chromium.launch();
    const page = await browser.newPage();
    
    // Navigate to the page
    await page.goto(URL, { 
      waitUntil: 'networkidle',
      timeout: 60000 
    });

    // Set a large viewport for better quality
    await page.setViewportSize({
      width: 1920,
      height: 1080
    });

    // Wait for any animations/transitions to complete
    await page.waitForTimeout(5000);

    // Scroll to top to ensure we capture from the beginning
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(1000);

    // Generate full page screenshot with high quality
    await page.screenshot({
      path: OUTPUT_PATH,
      fullPage: true,
      type: 'png'
    });

    await browser.close();
    
    console.log(`\n✓ Image generated successfully!`);
    console.log(`  Location: ${OUTPUT_PATH}`);
    console.log(`  Format: PNG (High Quality)`);
    console.log(`  You can import this into Figma or share it directly!`);
    
  } catch (error) {
    console.error('\n✗ Error generating image:', error.message);
    process.exit(1);
  } finally {
    // Kill the dev server
    console.log('\nStopping dev server...');
    devServer.kill();
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Done!');
  }
}

generateImage();

