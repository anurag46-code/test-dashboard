// Simple deployment script
const { execSync } = require('child_process');
const fs = require('fs');

console.log('🚀 Deploying Agent Dashboard...\n');

try {
  // Build the project
  console.log('📦 Building project...');
  execSync('npm run build', { stdio: 'inherit' });
  
  // Check if build was successful
  if (fs.existsSync('./dist')) {
    console.log('✅ Build successful!');
    console.log('\n📁 Production files are ready in ./dist/');
    console.log('\n🌐 To deploy:');
    console.log('1. Upload contents of ./dist/ to your web server');
    console.log('2. Configure your server to serve index.html for all routes');
    console.log('3. Set up SSL for HTTPS');
    console.log('\n🔧 For development:');
    console.log('Run "npm run dev" to start the development server');
  } else {
    console.log('❌ Build failed - dist folder not found');
  }
} catch (error) {
  console.log('❌ Deployment failed:', error.message);
}