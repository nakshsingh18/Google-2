// middleware/logger.ts
import { Request, Response, NextFunction } from 'express';

// Define log levels
export enum LogLevel {
  ERROR = 'ERROR',
  WARN = 'WARN',
  INFO = 'INFO',
  DEBUG = 'DEBUG'
}

// Color codes for console output
const colors = {
  ERROR: '\x1b[31m', // Red
  WARN: '\x1b[33m',  // Yellow
  INFO: '\x1b[36m',  // Cyan
  DEBUG: '\x1b[35m', // Magenta
  RESET: '\x1b[0m',  // Reset
  GREEN: '\x1b[32m', // Green
  BLUE: '\x1b[34m'   // Blue
};

// HTTP status code color mapping
const getStatusColor = (status: number): string => {
  if (status >= 500) return colors.ERROR;
  if (status >= 400) return colors.WARN;
  if (status >= 300) return colors.BLUE;
  if (status >= 200) return colors.GREEN;
  return colors.RESET;
};

// Logger class
export class Logger {
  private static instance: Logger;
  private logLevel: LogLevel;

  constructor(logLevel: LogLevel = LogLevel.INFO) {
    this.logLevel = logLevel;
  }

  static getInstance(logLevel?: LogLevel): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger(logLevel);
    }
    return Logger.instance;
  }

  private shouldLog(level: LogLevel): boolean {
    const levels = [LogLevel.ERROR, LogLevel.WARN, LogLevel.INFO, LogLevel.DEBUG];
    return levels.indexOf(level) <= levels.indexOf(this.logLevel);
  }

  private formatMessage(level: LogLevel, message: string, meta?: any): string {
    const timestamp = new Date().toISOString();
    const color = colors[level];
    const resetColor = colors.RESET;
    
    let logMessage = `${color}[${timestamp}] ${level}: ${message}${resetColor}`;
    
    if (meta) {
      logMessage += `\n${JSON.stringify(meta, null, 2)}`;
    }
    
    return logMessage;
  }

  error(message: string, meta?: any): void {
    if (this.shouldLog(LogLevel.ERROR)) {
      console.error(this.formatMessage(LogLevel.ERROR, message, meta));
    }
  }

  warn(message: string, meta?: any): void {
    if (this.shouldLog(LogLevel.WARN)) {
      console.warn(this.formatMessage(LogLevel.WARN, message, meta));
    }
  }

  info(message: string, meta?: any): void {
    if (this.shouldLog(LogLevel.INFO)) {
      console.info(this.formatMessage(LogLevel.INFO, message, meta));
    }
  }

  debug(message: string, meta?: any): void {
    if (this.shouldLog(LogLevel.DEBUG)) {
      console.debug(this.formatMessage(LogLevel.DEBUG, message, meta));
    }
  }

  // HTTP request logging
  logRequest(req: Request, res: Response, duration: number): void {
    const { method, originalUrl, ip, headers } = req;
    const { statusCode } = res;
    const userAgent = headers['user-agent'] || 'Unknown';
    const contentLength = res.get('content-length') || '0';
    
    const statusColor = getStatusColor(statusCode);
    const methodColor = method === 'GET' ? colors.GREEN : 
                       method === 'POST' ? colors.BLUE :
                       method === 'PUT' ? colors.WARN :
                       method === 'DELETE' ? colors.ERROR : colors.RESET;
    
    const logMessage = `${methodColor}${method}${colors.RESET} ${originalUrl} - ` +
                      `${statusColor}${statusCode}${colors.RESET} - ` +
                      `${duration}ms - ${contentLength} bytes - ${ip}`;
    
    if (statusCode >= 400) {
      this.warn(logMessage, { userAgent, headers: this.sanitizeHeaders(headers) });
    } else {
      this.info(logMessage);
    }
  }

  // Sanitize sensitive headers
  private sanitizeHeaders(headers: any): any {
    const sensitiveHeaders = ['authorization', 'cookie', 'x-api-key', 'x-auth-token'];
    const sanitized = { ...headers };
    
    sensitiveHeaders.forEach(header => {
      if (sanitized[header]) {
        sanitized[header] = '[REDACTED]';
      }
    });
    
    return sanitized;
  }

  // Log API errors with stack trace
  logApiError(error: Error, req: Request, context?: any): void {
    this.error(`API Error: ${error.message}`, {
      stack: error.stack,
      url: req.originalUrl,
      method: req.method,
      body: req.body,
      params: req.params,
      query: req.query,
      headers: this.sanitizeHeaders(req.headers),
      context
    });
  }

  // Log business logic events
  logBusinessEvent(event: string, data?: any): void {
    this.info(`Business Event: ${event}`, data);
  }

  // Log performance metrics
  logPerformance(operation: string, duration: number, metadata?: any): void {
    const level = duration > 1000 ? LogLevel.WARN : LogLevel.INFO;
    const message = `Performance: ${operation} took ${duration}ms`;
    
    if (level === LogLevel.WARN) {
      this.warn(message, metadata);
    } else {
      this.info(message, metadata);
    }
  }
}

// Create singleton instance
const logger = Logger.getInstance(
  process.env.LOG_LEVEL as LogLevel || LogLevel.INFO
);

// Express middleware for request logging
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  const startTime = Date.now();
  
  // Log incoming request
  logger.debug(`Incoming ${req.method} ${req.originalUrl}`, {
    ip: req.ip,
    userAgent: req.headers['user-agent'],
    body: req.method !== 'GET' ? req.body : undefined,
    query: Object.keys(req.query).length > 0 ? req.query : undefined
  });

  // Override res.end to capture response
  const originalEnd = res.end;
  res.end = function(chunk?: any, encoding?: any): Response {
    const duration = Date.now() - startTime;
    logger.logRequest(req, res, duration);
    
    // Call original end method
    originalEnd.call(res, chunk, encoding);
    return res;
  };

  next();
};

// Express middleware for error logging
export const errorLogger = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  logger.logApiError(error, req);
  next(error);
};

// Health check logging
export const logHealthCheck = (req: Request, res: Response, next: NextFunction): void => {
  logger.debug('Health check requested', {
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
    ip: req.ip
  });
  next();
};

// Rate limiting logging
export const logRateLimit = (req: Request, rateLimitInfo: any): void => {
  logger.warn('Rate limit exceeded', {
    ip: req.ip,
    url: req.originalUrl,
    method: req.method,
    limit: rateLimitInfo.limit,
    current: rateLimitInfo.current,
    remaining: rateLimitInfo.remaining,
    resetTime: new Date(rateLimitInfo.resetTime).toISOString()
  });
};

// Export logger instance and utilities
export { logger };
export default logger;