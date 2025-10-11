const { NestFactory } = require('@nestjs/core');
const { ExpressAdapter } = require('@nestjs/platform-express');
const express = require('express');

let cachedApp;

async function createNestApp() {
  if (!cachedApp) {
    try {
      console.log('Creating NestJS app...');

      // Try to load the AppModule from different locations
      let AppModule;

      // First, let's see what's available in the file system
      console.log('Checking available files...');
      try {
        const fs = require('fs');
        console.log('Current directory contents:', fs.readdirSync('.'));
        console.log('Parent directory contents:', fs.readdirSync('..'));
        if (fs.existsSync('../dist')) {
          console.log('Dist directory contents:', fs.readdirSync('../dist'));
        }
        if (fs.existsSync('../src')) {
          console.log('Src directory contents:', fs.readdirSync('../src'));
        }
      } catch (fsError) {
        console.log('Could not read directory contents:', fsError.message);
      }

      try {
        AppModule = require('../dist/app.module').AppModule;
        console.log('Using compiled AppModule');
      } catch (compiledError) {
        console.log('Compiled module not found, trying source...');
        try {
          AppModule = require('../src/app.module').AppModule;
          console.log('Using source AppModule');
        } catch (sourceError) {
          console.error('Both compiled and source modules failed:', {
            compiledError: compiledError.message,
            sourceError: sourceError.message,
          });
          throw new Error('AppModule not found in any location');
        }
      }

      const expressApp = express();
      const adapter = new ExpressAdapter(expressApp);
      cachedApp = await NestFactory.create(AppModule, adapter);
      await cachedApp.init();
      console.log('NestJS app created successfully');
    } catch (error) {
      console.error('Error creating NestJS app:', error);
      throw error;
    }
  }
  return cachedApp;
}

module.exports = async (req, res) => {
  try {
    console.log('Handling request:', req.method, req.url);
    const app = await createNestApp();
    const expressApp = app.getHttpAdapter().getInstance();

    return new Promise((resolve, reject) => {
      expressApp(req, res, (err) => {
        if (err) {
          console.error('Express error:', err);
          reject(err);
        } else {
          resolve();
        }
      });
    });
  } catch (error) {
    console.error('Error in serverless function:', error);
    res.status(500).json({
      error: 'Internal Server Error',
      message: error.message,
      stack: error.stack,
    });
  }
};
