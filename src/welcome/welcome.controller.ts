import { Controller, Get } from '@nestjs/common';
import { WelcomeService } from './welcome.service';

/**
 * Controller responsible for handling welcome and health check endpoints
 */
@Controller()
export class WelcomeController {
  constructor(private readonly welcomeService: WelcomeService) {}

  /**
   * Get welcome message for the API
   * @returns Welcome message with version and timestamp
   */
  @Get()
  getWelcome() {
    return this.welcomeService.getWelcomeMessage();
  }

  /**
   * Get API health status
   * @returns Health status information
   */
  @Get('health')
  getHealth() {
    return this.welcomeService.getHealthStatus();
  }
}
