# SEO Audit: thereflectere.com

**Date:** March 27, 2026
**Site:** https://thereflectere.com/
**Business:** The Reflectere — Men's & Couples Counselling & Therapy (Kelowna, Vancouver, BC)

---

## Executive Summary

The Reflectere is a counselling practice run by Jeremy Vaughan, a Registered Professional Counsellor, offering men's and couples therapy in Kelowna (in-person) and across BC/Canada (virtual). The site has several critical SEO issues that limit its visibility and search performance, including a potential security compromise, thin content strategy, inconsistent URL targeting, and likely missing technical SEO fundamentals.

**Overall SEO Health: Needs Improvement**

---

## 1. CRITICAL: Security Compromise Detected

A suspicious URL was found indexed by Google:

```
https://thereflectere.com/mutual1.php?IDNO=Nu1642499108&cid=400&g=18&m=1
```

**This is a classic indicator of a PHP mailer injection hack.** Files named `mutual1.php` are commonly planted by attackers to send spam emails from your server. This can:

- Get your domain blacklisted by email providers
- Cause Google to flag your site as compromised (manual penalty)
- Destroy domain trust and search rankings
- Expose your server to further exploitation

### Recommended Actions (URGENT)
- [ ] Immediately delete `mutual1.php` from your server
- [ ] Scan the entire server for other unknown/suspicious PHP files
- [ ] Check server access logs for unauthorized file uploads
- [ ] Update WordPress (or your CMS), all plugins, and themes
- [ ] Reset all passwords (hosting, CMS admin, FTP, database)
- [ ] Request removal of the hacked URL from Google Search Console
- [ ] Consider a full malware scan using Wordfence or Sucuri

---

## 2. Site Structure & Indexed Pages

### Pages Found in Google Index

| Page | URL | Title Tag |
|------|-----|-----------|
| Homepage | `/` | Men's & Couple Counselling & Therapy in Kelowna Vancouver & throughout BC \| The Reflectere |
| Men's Counselling | `/counselling-for-men-kelowna-vancouver-bc/` | Men's Counselling \| The Reflectere |
| Couples Counselling | `/couples-counselling-kelowna-vancouver-bc/` | Couples Counselling \| The Reflectere |
| Trauma | `/trauma-counselling-men-kelowna-vancouver-bc/` | Trauma \| The Reflectere |
| Anxiety | `/anxiety-counselling-men-kelowna-vancouver-bc/` | Anxiety \| The Reflectere |
| Depression | `/depression-counselling-men-kelowna-vancouver-bc/` | Depression \| The Reflectere |
| Anger Management | `/anger-management-counselling-men-kelowna-vancouver-bc/` | Anger Management and Emotions \| The Reflectere |
| Somatic Therapy | `/somatic-therapy-mens-counselling-vancouver/` | Somatic Therapy \| The Reflectere |
| IFS Therapy | `/internal-family-systems-ifs-vancouver-mens-counselling/` | Internal Family Systems (IFS) \| The Reflectere |
| NARM Therapy | `/neuroaffective-relational-model-narm-mens-counselling/` | NeuroAffective Relational Model (NARM) \| The Reflectere |
| About | `/about/` | About \| The Reflectere |
| Blog Post | `/reclaiming-your-agency-healing-after-childhood-trauma-through-narm/` | Reclaiming Your Agency: Healing after Childhood Trauma Through NARM \| The Reflectere |
| **HACKED** | `/mutual1.php?...` | Thereflectere (no branding — confirms compromise) |

**Total indexed pages: ~12 legitimate + 1 compromised**

---

## 3. Title Tag Analysis

### Issues Found

| Issue | Pages Affected | Severity |
|-------|---------------|----------|
| Generic/vague titles (e.g., "Trauma", "Anxiety", "Depression") | 4+ service pages | High |
| Missing location keywords in some titles | Therapy modality pages | Medium |
| Inconsistent title format | Multiple pages | Low |

### Recommendations

- **Service pages** should have descriptive titles with target keywords:
  - Bad: `Trauma | The Reflectere`
  - Better: `Trauma Counselling for Men in Kelowna & Vancouver BC | The Reflectere`
  - Bad: `Anxiety | The Reflectere`
  - Better: `Anxiety Therapy for Men — Kelowna & Virtual BC | The Reflectere`

- **Therapy modality pages** use Vancouver in URLs but not consistently in titles:
  - `/somatic-therapy-mens-counselling-vancouver/` — title says "Somatic Therapy | The Reflectere" (no location)
  - Should include "Kelowna" since that's where in-person sessions now happen

- Keep titles under 60 characters for full display in SERPs

---

## 4. URL Structure Analysis

### Issues Found

- **Location inconsistency**: Some URLs reference "kelowna-vancouver-bc" while therapy modality pages only reference "vancouver":
  - `/somatic-therapy-mens-counselling-vancouver/`
  - `/internal-family-systems-ifs-vancouver-mens-counselling/`
  - `/neuroaffective-relational-model-narm-mens-counselling/`

  But the business now appears to be primarily based in **Kelowna** with virtual services across BC. The Vancouver references may be outdated.

- **Men's counselling URL changed**: Two different URLs appear in search results:
  - `/counselling-for-men-vancouver-victoria-bc/` (older)
  - `/counselling-for-men-kelowna-vancouver-bc/` (newer)

  Ensure old URLs 301-redirect to the current canonical version.

### Recommendations
- Audit all URLs for location accuracy
- Set up 301 redirects for any changed URLs
- Maintain consistent URL naming conventions

---

## 5. Content Strategy

### Current State
- **Service pages**: ~6 condition-specific pages (trauma, anxiety, depression, anger)
- **Therapy modality pages**: ~3 (Somatic, IFS, NARM)
- **Blog posts**: Only 1 found indexed ("Reclaiming Your Agency")
- **No FAQ pages detected**
- **No resource/guide pages detected**

### Issues
- **Extremely thin blog/content strategy** — only 1 blog post indexed
- **Missing high-value content** that potential clients search for:
  - "Signs you need therapy" / "When to seek counselling"
  - "What to expect in your first counselling session"
  - "Men's mental health in BC" topics
  - "How does somatic therapy work"
  - "IFS therapy explained"
  - "Benefits of couples counselling"

### Recommendations
- [ ] Publish 2-4 blog posts per month targeting long-tail keywords
- [ ] Create FAQ sections on each service page (great for featured snippets)
- [ ] Write location-specific content (e.g., "Men's Counselling in Kelowna: What to Know")
- [ ] Add an FAQ/Resources hub page
- [ ] Target informational keywords to build topical authority

---

## 6. Local SEO

### Issues Likely Present
- No evidence of Google Business Profile optimization in search results
- Service area appears to have shifted (Vancouver → Kelowna) without full site update
- No local schema markup detected in search snippets (no star ratings, hours, etc.)

### Recommendations
- [ ] Claim and optimize Google Business Profile for Kelowna
- [ ] Add LocalBusiness or ProfessionalService schema markup to the site
- [ ] Ensure NAP (Name, Address, Phone) consistency across all directories
- [ ] Get listed on therapy-specific directories (Psychology Today, Theravive, etc.)
- [ ] Add a dedicated "Contact" or "Location" page with embedded Google Map
- [ ] Build local citations (Yelp, Yellow Pages, BC therapy directories)

---

## 7. Technical SEO (Inferred)

Since direct page access was blocked, these items should be manually verified:

### Must-Check Items
- [ ] **Meta descriptions**: Likely missing or generic on many pages (Google snippets pulled body text instead of meta descriptions)
- [ ] **Canonical tags**: Verify each page has a proper `<link rel="canonical">` tag
- [ ] **robots.txt**: Returned 403 — ensure it exists and isn't blocking important pages
- [ ] **XML Sitemap**: Could not be accessed — ensure `/sitemap.xml` exists and is submitted to Google Search Console
- [ ] **SSL Certificate**: Site uses HTTPS (good)
- [ ] **Mobile responsiveness**: Test on Google's Mobile-Friendly Test
- [ ] **Core Web Vitals**: Run PageSpeed Insights at https://pagespeed.web.dev/
- [ ] **Schema markup**: Add structured data (LocalBusiness, FAQPage, Article for blog posts)
- [ ] **Open Graph / Twitter cards**: Ensure proper social sharing metadata on all pages
- [ ] **Image alt text**: Audit all images for descriptive alt attributes
- [ ] **Internal linking**: Ensure service pages cross-link to relevant therapy modality pages
- [ ] **404 page**: Ensure a custom 404 page exists

---

## 8. Keyword Targeting Analysis

### Primary Keywords (by page)

| Page | Likely Target Keywords | Competition |
|------|----------------------|-------------|
| Homepage | men's counselling kelowna, men's therapy BC | Medium |
| Men's Counselling | counselling for men vancouver, men's therapist BC | Medium-High |
| Couples Counselling | couples counselling kelowna, couples therapy BC | High |
| Trauma | trauma counselling men, trauma therapy kelowna | Medium |
| Anxiety | anxiety counselling men, anxiety therapy BC | Medium-High |
| Depression | depression counselling men, men's depression therapy | Medium |
| Somatic Therapy | somatic therapy vancouver, somatic counselling men | Low-Medium |
| IFS | IFS therapy vancouver, internal family systems BC | Low |
| NARM | NARM therapy, neuroaffective relational model counselling | Low |

### Missing Keyword Opportunities
- "online therapy for men BC"
- "virtual counselling British Columbia"
- "male therapist kelowna"
- "men's mental health counselling canada"
- "affordable therapy kelowna"
- "PTSD therapy for men BC"
- "relationship counselling for men"
- "anger management therapy kelowna"

---

## 9. Competitive Positioning

### Strengths
- **Niche focus**: Men's counselling is a specific, underserved niche with lower competition
- **Multiple therapy modalities**: IFS, NARM, and Somatic therapy pages target lower-competition keywords
- **Service area pages**: Location-targeted URLs for Kelowna/Vancouver

### Weaknesses
- Very few indexed pages compared to competitors
- Minimal blog content (1 post vs. competitors with dozens)
- No visible review/testimonial signals in search results
- No apparent directory listings driving referral traffic

---

## 10. Priority Action Plan

### Immediate (This Week)
1. **Remove `mutual1.php` and scan for malware** — this is the #1 priority
2. Request malicious URL removal from Google Search Console
3. Update all CMS/plugin/theme software and change all passwords

### Short-Term (1-4 Weeks)
4. Rewrite all title tags to include target keywords + location
5. Add unique, compelling meta descriptions to every page (150-160 chars)
6. Add LocalBusiness schema markup
7. Submit XML sitemap to Google Search Console
8. Set up Google Business Profile for Kelowna location
9. Fix URL/location inconsistencies and set up 301 redirects

### Medium-Term (1-3 Months)
10. Add FAQ sections to each service page
11. Start publishing 2-4 blog posts per month
12. Build local citations and directory listings
13. Add testimonials/reviews to the site (with Review schema)
14. Optimize images (compression, alt text, WebP format)
15. Improve internal linking between related service/modality pages

### Long-Term (3-6 Months)
16. Build backlink profile through guest posts, therapy directories, local press
17. Create comprehensive resource guides (pillar content)
18. Consider adding a "Book Now" schema for appointment booking
19. Monitor and improve Core Web Vitals scores
20. Track keyword rankings and adjust strategy quarterly

---

## Tools for Ongoing Monitoring

- **Google Search Console**: Monitor indexing, search performance, and security issues
- **Google Analytics 4**: Track traffic, user behavior, and conversions
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **Ahrefs/Semrush**: Backlink monitoring and keyword tracking (free tiers available)

---

*This audit was conducted using publicly available search data. A deeper technical audit requires direct access to the site's HTML source, Google Search Console, and server logs.*
