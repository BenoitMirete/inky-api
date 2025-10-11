import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { WelcomeService } from './welcome.service';

/**
 * Controller responsible for handling welcome and health check endpoints
 */
@ApiTags('welcome')
@Controller()
export class WelcomeController {
  constructor(private readonly welcomeService: WelcomeService) {}

  /**
   * Get welcome message for the API
   * @returns Welcome message with version and timestamp
   */
  @Get()
  @ApiOperation({ summary: 'Get welcome message' })
  @ApiResponse({
    status: 200,
    description: 'Welcome message with API information',
    schema: {
      type: 'object',
      properties: {
        message: { type: 'string', example: 'Welcome to Inky API! 🎨' },
        version: { type: 'string', example: '1.0.0' },
        timestamp: { type: 'string', example: '2025-10-11T14:23:35.725Z' },
      },
    },
  })
  getWelcome(): { message: string; version: string; timestamp: string } {
    return this.welcomeService.getWelcomeMessage();
  }

  /**
   * Get API health status
   * @returns Health status information
   */
  @Get('health')
  @ApiOperation({ summary: 'Get API health status' })
  @ApiResponse({
    status: 200,
    description: 'API health status information',
    schema: {
      type: 'object',
      properties: {
        status: { type: 'string', example: 'healthy' },
        uptime: { type: 'number', example: 123.456 },
      },
    },
  })
  getHealth(): { status: string; uptime: number } {
    return this.welcomeService.getHealthStatus();
  }
}
