
import { Controller, Get, Query, UseGuards, Req } from '@nestjs/common';
import { DiscoveryService } from './discovery.service';
import { AuthGuard } from '@nestjs/passport'; // Assuming we use standard AuthGuard

@Controller('discovery')
export class DiscoveryController {
    constructor(private readonly discoveryService: DiscoveryService) { }

    // @UseGuards(AuthGuard('jwt')) // Uncomment when Auth is fully active on client
    @Get('feed')
    getFeed(
        @Query('lat') lat: number,
        @Query('long') long: number,
        @Query('verticalId') verticalId: string, // In real app, from headers/context
        @Query('radius') radius: number = 10000, // meters
    ) {
        // Mock user ID for now if no auth
        const userId = "mock-user-id";
        // In real implementation: const userId = req.user.id;

        // Service signature: lat, long, verticalId, filters, radius
        return this.discoveryService.getFeed(Number(lat), Number(long), verticalId, {}, radius);
    }
}
