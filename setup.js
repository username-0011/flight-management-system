#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Flight Reservation System Setup');
console.log('==================================\n');

// Check if Node.js is installed
function checkNodeVersion() {
    try {
        const version = process.version;
        const majorVersion = parseInt(version.slice(1).split('.')[0]);
        
        if (majorVersion < 14) {
            console.error('❌ Node.js version 14 or higher is required.');
            console.error(`   Current version: ${version}`);
            console.error('   Please update Node.js: https://nodejs.org/');
            process.exit(1);
        }
        
        console.log(`✅ Node.js version: ${version}`);
        return true;
    } catch (error) {
        console.error('❌ Node.js is not installed.');
        console.error('   Please install Node.js: https://nodejs.org/');
        process.exit(1);
    }
}

// Check if MongoDB is running
function checkMongoDB() {
    try {
        execSync('mongod --version', { stdio: 'pipe' });
        console.log('✅ MongoDB is installed');
        
        // Try to connect to MongoDB
        try {
            execSync('mongo --eval "db.runCommand({ping: 1})"', { stdio: 'pipe' });
            console.log('✅ MongoDB is running');
            return true;
        } catch (error) {
            console.log('⚠️  MongoDB is installed but not running');
            console.log('   Please start MongoDB:');
            console.log('   - Windows: net start MongoDB');
            console.log('   - macOS: brew services start mongodb-community');
            console.log('   - Linux: sudo systemctl start mongod');
            return false;
        }
    } catch (error) {
        console.log('❌ MongoDB is not installed');
        console.log('   Please install MongoDB: https://www.mongodb.com/try/download/community');
        return false;
    }
}

// Install dependencies
function installDependencies() {
    console.log('\n📦 Installing dependencies...');
    try {
        execSync('npm install', { stdio: 'inherit' });
        console.log('✅ Dependencies installed successfully');
        return true;
    } catch (error) {
        console.error('❌ Failed to install dependencies');
        console.error('   Please run: npm install');
        return false;
    }
}

// Create necessary directories
function createDirectories() {
    const dirs = ['models', 'routes', 'public'];
    
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
            console.log(`✅ Created directory: ${dir}`);
        }
    });
}

// Check if config.env exists
function checkConfig() {
    if (!fs.existsSync('config.env')) {
        console.log('⚠️  config.env not found, using default configuration');
        return false;
    }
    console.log('✅ Configuration file found');
    return true;
}

// Seed database
function seedDatabase() {
    console.log('\n🌱 Seeding database with sample data...');
    try {
        execSync('node seedData.js', { stdio: 'inherit' });
        console.log('✅ Database seeded successfully');
        return true;
    } catch (error) {
        console.log('⚠️  Failed to seed database');
        console.log('   You can run it manually later: node seedData.js');
        return false;
    }
}

// Main setup function
async function setup() {
    console.log('Checking system requirements...\n');
    
    // Check Node.js
    checkNodeVersion();
    
    // Check MongoDB
    const mongoRunning = checkMongoDB();
    
    // Create directories
    createDirectories();
    
    // Check configuration
    checkConfig();
    
    // Install dependencies
    const depsInstalled = installDependencies();
    
    if (!depsInstalled) {
        console.log('\n❌ Setup failed. Please fix the issues above and try again.');
        process.exit(1);
    }
    
    // Seed database if MongoDB is running
    if (mongoRunning) {
        seedDatabase();
    }
    
    console.log('\n🎉 Setup completed successfully!');
    console.log('\nNext steps:');
    console.log('1. Make sure MongoDB is running');
    console.log('2. Start the application: npm start');
    console.log('3. Open your browser: http://localhost:3000');
    console.log('\nSample users:');
    console.log('- john.doe@example.com / password123');
    console.log('- jane.smith@example.com / password123');
    console.log('- admin@skyreserve.com / admin123');
    console.log('\nHappy coding! ✈️');
}

// Run setup
setup().catch(error => {
    console.error('❌ Setup failed:', error.message);
    process.exit(1);
});
