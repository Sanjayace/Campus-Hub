# 🔐 Security Policy - Campus Hub

## Overview

This document outlines the security practices and policies for the Campus Hub application. Our priority is protecting user data and maintaining application integrity.

---

## 🛡️ Authentication & Authorization

### Session Management
- JWT token-based authentication via Supabase
- Secure session cookies with `httpOnly` flag
- Automatic session expiry after 24 hours
- Re-authentication required for sensitive operations

### Password Security
- **Minimum 8 characters** required
- Complex password recommendations enforced during registration
- Password hashing using bcrypt (Supabase standard)
- Passwords never transmitted in plain text
- Current password verification required for password changes

### Role-Based Access Control (RBAC)
- Three roles: `student`, `teacher`, `admin`
- Protected routes enforce role validation
- Access denied for unauthorized roles
- Transparent error handling with redirection

---

## 🔒 Data Protection

### Client-Side Security
- Environment variables never exposed (use `VITE_` prefix)
- XSS protection headers enabled
- CSRF tokens handled by Supabase SDK
- Content Security Policy (CSP) enforced

### Server-Side Security
- Supabase Row-Level Security (RLS) enabled on all tables
- API keys validated on every request
- Service role key never exposed to frontend
- Rate limiting on API endpoints

### Database Security
- Encrypted connections (HTTPS/TLS)
- User data isolated by row-level policies
- Sensitive fields encrypted at rest
- Regular automated backups

---

## 🔑 Credential Management

### Protected Credentials
```
✅ Store in Supabase Secrets:
- TWILIO_ACCOUNT_SID
- TWILIO_AUTH_TOKEN
- TWILIO_VERIFY_SERVICE_SID
- SUPABASE_SERVICE_ROLE_KEY

❌ Never commit to git:
- API keys
- Secrets
- Database credentials
- Auth tokens
```

### Environment Variables
- Use `.env.example` template (commit this)
- Add `.env` to `.gitignore` (never commit)
- Rotate keys quarterly
- Use different keys for dev/staging/production

---

## 🚨 Threat Prevention

### Cross-Site Scripting (XSS)
- Input sanitization via React escaping
- DOMPurify for user-generated content
- CSP headers block inline scripts
- Regular dependency audits

### CSRF Protection
- CSRF tokens included in state-changing requests
- Same-site cookies prevent cross-site requests
- Supabase SDK handles token management

### SQL Injection
- Parameterized queries via Supabase client
- No raw SQL concatenation
- ORM patterns prevent injection

### Man-in-the-Middle (MITM)
- HTTPS/TLS enforced in production
- Certificate pinning ready for mobile
- Secure headers prevent downgrade attacks

---

## 📱 Privacy & Compliance

### Data Collection
- Only necessary user data collected
- Clear consent before data collection
- User can request data export
- GDPR/Privacy law compliance ready

### Third-Party Services
- Supabase for authentication & database
- Twilio for SMS OTP verification
- No tracking pixels or analytics tracking
- User data not shared without consent

---

## 🔄 Incident Response

### Security Vulnerabilities
If you discover a vulnerability:

1. **Do NOT** post publicly
2. **Email** security@collegecampushub.app
3. **Include details** about the vulnerability
4. **Allow 48 hours** for response

### Response Timeline
- Critical: Fixed within 24 hours
- High: Fixed within 1 week
- Medium: Fixed within 2 weeks
- Low: Fixed in next release

---

## ✅ Security Checklist for Deployment

Before launching to production:

- [ ] All environment variables configured
- [ ] Supabase RLS enabled on all tables
- [ ] HTTPS/TLS certificate installed
- [ ] Rate limiting configured
- [ ] DDoS protection enabled
- [ ] Backup strategy implemented
- [ ] Monitoring & alerting configured
- [ ] Security headers verified
- [ ] Dependencies audited (`npm audit`)
- [ ] Database credentials rotated

---

## 🔍 Security Best Practices for Users

### Users Should:
- ✅ Use strong, unique passwords
- ✅ Enable 2FA when available
- ✅ Keep devices updated
- ✅ Never share login credentials
- ✅ Report suspicious activity immediately
- ✅ Use official links to access the app

### Users Should NOT:
- ❌ Share passwords via email/chat
- ❌ Use same password for multiple sites
- ❌ Login from untrusted networks
- ❌ Ignore security warnings
- ❌ Click suspicious links

---

## 📊 Monitoring & Logging

### Monitored Events
- Failed login attempts (after 3 attempts: temporary lockout)
- Unauthorized access attempts
- API errors and rate limit triggers
- Database connection failures
- Password change events

### Log Retention
- Security events: 90 days
- Audit logs: 1 year
- Application errors: 30 days

---

## 🔐 Supported Versions

| Version | Status          | Security Updates |
| ------- | --------------- | --------------- |
| 1.0+    | ✅ Supported    | Yes             |
| < 1.0   | ❌ Unsupported  | No              |

**Note:** Always use the latest version for security patches.

---

## 🛠️ Developer Security Guidelines

1. **Never log sensitive data** (passwords, tokens, email addresses)
2. **Validate input** on both client and server
3. **Use prepared statements** for database queries
4. **Implement rate limiting** for API endpoints
5. **Keep dependencies updated** (weekly `npm audit`)
6. **Review code before merge** (require PR reviews)
7. **Use environment variables** for all secrets
8. **Document security assumptions** in code

---

## 📞 Contact & Support

**Security Questions?**
- Email: security@collegecampushub.app
- Report bugs: issues@collegecampushub.app

**For more information:**
- [Supabase Security](https://supabase.com/docs/guides/security)
- [OWASP Top 10](https://owasp.org/Top10/)
- [React Security](https://react.dev/learn/security)

---

**Last Updated:** April 4, 2026
**Version:** 1.0
