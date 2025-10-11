const { NestFactory } = require('@nestjs/core');
const { AppModule } = require('../dist/app.module');
const { ExpressAdapter } = require('@nestjs/platform-express');
const express = require('express');

let cachedApp;

async function createNestApp() {
  if (!cachedApp) {
    try {
      console.log('Creating NestJS app...');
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

    // Wrap in a promise to handle async properly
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
