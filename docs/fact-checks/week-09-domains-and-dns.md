# Fact check: "Domain and DNS" (Week 9, Lesson 2)

- **Checked:** 2026-12-09 · sources read **before** writing
- **Lesson file:** `src/content/lessons/week-09/domains-and-dns/en.js` (English only)

## Sources read

| # | Source | URL |
|---|---|---|
| A | MDN: What is a domain name? | https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_domain_name |
| B | MDN Glossary: DNS | https://developer.mozilla.org/en-US/docs/Glossary/DNS |
| C | AWS Route 53: Supported DNS record types | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html (read via its `.md` version) |
| D | AWS Route 53: How internet traffic is routed | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html |
| E | MDN Glossary: TTL | https://developer.mozilla.org/en-US/docs/Glossary/TTL |

Cloudflare's learning pages were tried first but blocked automated reading, so they are not cited.

## Claims

| Claim in lesson | Source | Verdict |
|---|---|---|
| DNS translates domain names into IP addresses | B, D | ✅ |
| You rent a domain for one or more years via a registrar; you never own it | A: "you pay for the right to use a domain name for one or more years… you never own the domain name" | ✅ (wording corrected while writing) |
| Lookup checks local caches, then asks a DNS server | A: "How does a DNS request work?" | ✅ Simplified in the flow |
| A = IPv4, AAAA = IPv6, CNAME = another name, MX = mail servers, TXT = text strings | C | ✅ |
| TTL = seconds a DNS answer may be cached | E | ✅ |
| Lowering TTL before a migration; certificates per name; auto-renew | General operations practice | ℹ️ Generalisation |

## Illustrative content

`bookshop.example`, the IPs (documentation ranges 192.0.2.0/24 and 2001:db8::/32), the migration story.

## Outcome

One correction while writing: "usually for a year" → "for one or more years", to match A.
