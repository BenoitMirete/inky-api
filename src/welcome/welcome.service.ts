import { Injectable } from '@nestjs/common';

/**
 * Service responsible for providing welcome messages and API information
 */
@Injectable()
export class WelcomeService {
  /**
   * Get the welcome message for the API
   * @returns Welcome message object
   */
  getWelcomeMessage(): { message: string; version: string; timestamp: string } {
    return {
      message: 'Welcome to Inky API! 🎨',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Get API health status
   * @returns Health status object
   */
  getHealthStatus(): { status: string; uptime: number } {
    return {
      status: 'healthy',
      uptime: process.uptime(),
    };
  }
}
