
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

// Extend Express Request to include verticalId
declare global {
    namespace Express {
        interface Request {
            verticalId?: string;
        }
    }
}

@Injectable()
export class VerticalContextMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {
        const verticalId = req.headers['x-vertical-id'];
        if (verticalId) {
            req.verticalId = Array.isArray(verticalId) ? verticalId[0] : verticalId;
        }
        next();
    }
}
