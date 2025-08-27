import type { NextRequest } from 'next/server'

// 🔒 Configurações de Segurança do Acode Lab
export const SECURITY_CONFIG = {
  // Content Security Policy
  CSP: {
    'default-src': ["'self'"],
    'script-src': ["'self'", "'unsafe-eval'", "'unsafe-inline'", "https://vercel.live"],
    'style-src': ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
    'font-src': ["'self'", "https://fonts.gstatic.com"],
    'img-src': ["'self'", "data:", "https:"],
    'media-src': ["'self'", "data:"],
    'object-src': ["'none'"],
    'base-uri': ["'self'"],
    'form-action': ["'self'"],
    'frame-ancestors': ["'none'"],
    'connect-src': ["'self'", "https:", "wss:"],
  },
  
  // Headers de Segurança
  SECURITY_HEADERS: {
    'X-DNS-Prefetch-Control': 'on',
    'X-XSS-Protection': '1; mode=block',
    'X-Frame-Options': 'DENY',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  },
  
  // Rate Limiting (desabilitado para desenvolvimento)
  RATE_LIMITING: {
    ENABLED: false,
    REQUESTS_PER_MINUTE: 60,
    BURST_LIMIT: 10,
  },
  
  // Sanitização
  SANITIZATION: {
    MAX_REQUEST_BODY_SIZE: 1024 * 1024, // 1MB
    BLOCKED_PATTERNS: [
      /<script[^>]*>.*?<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi,
    ],
  },
  
  // Detecção de Risco
  RISK_FACTORS: {
    SUSPICIOUS_USER_AGENTS: [
      'bot', 'crawler', 'spider', 'scraper',
    ],
    HIGH_RISK_PATHS: [
      '/admin', '/api/internal', '/debug',
    ],
    MAX_RISK_SCORE: 100,
  },
}

// 🛡️ Mensagens de Erro de Segurança
export const SECURITY_ERRORS = {
  RATE_LIMITED: 'Muitas requisições. Tente novamente em alguns instantes.',
  HIGH_RISK_REQUEST: 'Requisição bloqueada por motivos de segurança.',
  INVALID_CONTENT_TYPE: 'Tipo de conteúdo inválido.',
  REQUEST_TOO_LARGE: 'Requisição muito grande.',
  BLOCKED_PATTERN: 'Conteúdo contém padrões não permitidos.',
}

// 🔍 Utilidades de Segurança
export class SecurityUtils {
  /**
   * Calcula score de risco da requisição
   */
  static calculateRiskScore(request: NextRequest): number {
    let score = 0
    const userAgent = request.headers.get('user-agent')?.toLowerCase() || ''
    const pathname = request.nextUrl.pathname
    
    // Verificar User-Agent suspeito
    SECURITY_CONFIG.RISK_FACTORS.SUSPICIOUS_USER_AGENTS.forEach(pattern => {
      if (userAgent.includes(pattern)) {
        score += 20
      }
    })
    
    // Verificar caminhos de alto risco
    SECURITY_CONFIG.RISK_FACTORS.HIGH_RISK_PATHS.forEach(path => {
      if (pathname.startsWith(path)) {
        score += 30
      }
    })
    
    // Headers ausentes ou suspeitos
    if (!request.headers.get('referer') && request.method === 'POST') {
      score += 10
    }
    
    return Math.min(score, SECURITY_CONFIG.RISK_FACTORS.MAX_RISK_SCORE)
  }
  
  /**
   * Determina se uma requisição deve ser bloqueada
   */
  static shouldBlockRequest(request: NextRequest): boolean {
    const riskScore = this.calculateRiskScore(request)
    
    // Bloquear apenas scores extremamente altos
    return riskScore >= 80
  }
  
  /**
   * Mascara IP para logs
   */
  static maskIP(ip: string): string {
    if (!ip || ip === 'unknown') return 'unknown'
    
    const parts = ip.split('.')
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.xxx.xxx`
    }
    
    // IPv6 ou formato não padrão
    return ip.substring(0, 8) + 'xxx'
  }
  
  /**
   * Sanitiza entrada de usuário
   */
  static sanitizeInput(input: string): string {
    let sanitized = input
    
    SECURITY_CONFIG.SANITIZATION.BLOCKED_PATTERNS.forEach(pattern => {
      sanitized = sanitized.replace(pattern, '')
    })
    
    return sanitized.trim()
  }
  
  /**
   * Valida Content-Type
   */
  static isValidContentType(contentType: string | null): boolean {
    if (!contentType) return false
    
    const validTypes = [
      'application/json',
      'application/x-www-form-urlencoded',
      'multipart/form-data',
      'text/plain',
    ]
    
    return validTypes.some(type => contentType.includes(type))
  }
  
  /**
   * Gera hash para rate limiting (desabilitado)
   */
  static generateRateLimitKey(request: NextRequest): string {
    const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    const pathname = request.nextUrl.pathname
    
    return `${this.maskIP(ip)}:${pathname}`
  }
}

// 📊 Logger de Segurança
export class SecurityLogger {
  static log(level: 'info' | 'warn' | 'error', message: string, data?: any) {
    const timestamp = new Date().toISOString()
    const logData = {
      timestamp,
      level,
      message,
      ...(data && { data }),
    }
    
    if (process.env.NODE_ENV === 'development') {
      console.log(`🔒 [SECURITY ${level.toUpperCase()}] ${message}`, data || '')
    }
    
    // Em produção, enviar para serviço de logging
    // TODO: Implementar logging para produção
  }
  
  static logSuspiciousActivity(request: NextRequest, reason: string) {
    const ip = SecurityUtils.maskIP(
      request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    )
    
    this.log('warn', 'Atividade suspeita detectada', {
      ip,
      pathname: request.nextUrl.pathname,
      userAgent: request.headers.get('user-agent'),
      reason,
    })
  }
  
  static logBlockedRequest(request: NextRequest, reason: string) {
    const ip = SecurityUtils.maskIP(
      request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    )
    
    this.log('error', 'Requisição bloqueada', {
      ip,
      pathname: request.nextUrl.pathname,
      userAgent: request.headers.get('user-agent'),
      reason,
    })
  }
}

export default {
  SECURITY_CONFIG,
  SECURITY_ERRORS,
  SecurityUtils,
  SecurityLogger,
}