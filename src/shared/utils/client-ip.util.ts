import type { Request } from 'express';
import { IS_DEV_ENV } from './is-dev.util.js';

export function getClientIP(req?: Request): string {
  if (!req) {
    return '0.0.0.0';
  }

  return IS_DEV_ENV
    ? '173.166.164.121'
    : Array.isArray(req.headers['cf-connecting-ip'])
      ? req.headers['cf-connecting-ip'][0]
      : req.headers['cf-connecting-ip'] ||
        (typeof req.headers['x-forwarded-for'] === 'string'
          ? req.headers['x-forwarded-for'].split(',')[0].trim()
          : req.ip || '0.0.0.0');
}
