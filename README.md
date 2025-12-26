# Painting Contractor Landing Page Template

A configurable landing page template for painting contractors. Change business info, colors, and content by editing one file.

---

## Quick Start

1. Edit `site-config.json` with client info
2. Claude will add relevant stock images via Unsplash URLs
3. Deploy to Vercel
4. (Optional) Replace stock images with client's real photos later

---

## File Structure

```
painting-template/
├── index.html          # Main page (don't edit)
├── site-config.json    # ← EDIT THIS FILE
├── css/
│   └── styles.css      # Styles (don't edit unless customizing)
├── js/
│   └── main.js         # Logic (don't edit)
├── assets/             # For local images if needed
└── README.md
```

---

## Image System

All images are loaded via URLs in `site-config.json`. The template comes pre-configured with Unsplash stock photos relevant to painting contractors.

### Image Structure in Config

```json
"logo": {
    "path": "data:image/svg+xml,..." // SVG logo or image URL
},
"hero": {
    "backgroundImage": "https://images.unsplash.com/photo-xxxxx?w=1920&h=1080&fit=crop&q=80"
},
"about": {
    "image": "https://images.unsplash.com/photo-xxxxx?w=800&h=600&fit=crop&q=80"
},
"gallery": {
    "images": [
        { "src": "https://images.unsplash.com/photo-xxxxx?w=800&h=600&fit=crop&q=80", "alt": "Project description" }
    ]
}
```

### Best Practices for Image URLs

When customizing images:

1. **Use Unsplash for quick setup:**
   - Visit [unsplash.com](https://unsplash.com)
   - Search for relevant terms (e.g., "interior painting", "home renovation", "professional workers")
   - Copy the photo ID from the URL
   - Format: `https://images.unsplash.com/photo-[ID]?w=800&h=600&fit=crop&q=80`

2. **Image Dimensions:**
   - **Hero:** 1920×1080 (wide banner)
   - **About:** 800×600 (landscape)
   - **Gallery:** 800×600 (consistent aspect ratio)

3. **To use client's real photos:**
   - Upload photos to the `assets/images/` folder
   - Replace URLs with local paths: `assets/images/hero.jpg`
   - Optimize images first (use tinypng.com)

### Recommended Unsplash Search Terms
- Interior painting / room renovation
- Exterior home painting / house painting
- Professional painters / construction crew
- Cabinet painting / kitchen renovation
- Deck staining / outdoor construction
- Commercial office / business spaces

---

## Configuration Guide

### Business Info
```json
"business": {
    "name": "Pro Coat Painters",
    "tagline": "Quality Painting That Lasts",
    "phone": "(555) 123-4567",
    "email": "info@procoatpainters.com",
    "address": "123 Main Street",
    "city": "St. Louis",
    "state": "MO",
    "zip": "63101"
}
```

### Theme & Colors
```json
"theme": {
    "mode": "light",           // "light" or "dark"
    "primaryColor": "#2563eb", // Main brand color
    "secondaryColor": "#1e3a5f", // Darker accent
    "accentColor": "#f59e0b"   // Stars, highlights
}
```

### Common Color Presets

| Style | Primary | Secondary |
|-------|---------|-----------|
| Blue (default) | `#2563eb` | `#1e3a5f` |
| Green | `#059669` | `#064e3b` |
| Red | `#dc2626` | `#7f1d1d` |
| Orange | `#ea580c` | `#7c2d12` |
| Purple | `#7c3aed` | `#4c1d95` |
| Teal | `#0891b2` | `#155e75` |

### Services
Edit the services array. Available icons:
- `interior`
- `exterior`
- `cabinet`
- `deck`
- `commercial`
- `color`

### Testimonials
Add/remove testimonials in the array. Each needs:
- `quote` - The testimonial text
- `name` - Customer name
- `location` - City, State
- `rating` - Number 1-5

### Service Areas
List all cities/neighborhoods served:
```json
"serviceAreas": {
    "headline": "Proudly Serving the Greater St. Louis Area",
    "areas": ["St. Louis", "Clayton", "Kirkwood", ...]
}
```

### SEO
```json
"seo": {
    "title": "Pro Coat Painters | St. Louis House Painting",
    "description": "Professional painting services in St. Louis...",
    "keywords": "painting contractor, house painter, St. Louis..."
}
```

---

## Adding Images

### Required Images
| File | Size | Description |
|------|------|-------------|
| `logo.png` | ~200x60px | Business logo |
| `hero-bg.jpg` | 1920x1080px | Hero background |
| `about.jpg` | 800x600px | About section image |
| `gallery-1.jpg` - `gallery-6.jpg` | 800x600px | Project photos |

### Image Tips
- Use `.jpg` for photos, `.png` for logos
- Optimize images before uploading (tinypng.com)
- If no images yet, placeholders will show

---

## Deploying to Vercel

### Option 1: GitHub + Vercel (Recommended)

1. Push template to GitHub as new repo
2. Go to vercel.com → New Project
3. Import your GitHub repo
4. Deploy (auto-detects static site)
5. Get your live URL

### Option 2: Vercel CLI

```bash
npm i -g vercel
cd painting-template
vercel
```

---

## Creating a New Client Site

1. **Copy the template folder**
   ```bash
   cp -r painting-template client-name-painting
   ```

2. **Edit site-config.json** with client details

3. **Add client's logo and images**

4. **Push to new GitHub repo**

5. **Deploy to Vercel**

6. **Send preview link to client**

---

## Replacing the Contact Form

The template includes a placeholder form. To use JotForm:

1. Create form in JotForm
2. Get embed code
3. In `index.html`, find `<form class="contact-form">`
4. Replace entire `<form>...</form>` with JotForm embed

---

## Customization

### Fonts
Default fonts are Inter (body) and Playfair Display (headings).

To change, edit the Google Fonts link in `index.html` and update `--font-body` and `--font-heading` in `styles.css`.

### Layout Changes
For structural changes, edit `index.html` and `styles.css`.

---

## Quick Workflow: Creating a New Client Site

### Option A: Automated (Recommended)

**You:** "New painter site. Business: Fresh Coat Pro. City: Denver. Phone: 720-555-1234. Colors: green and dark green."

**Claude will:**
1. Copy template folder
2. Update `site-config.json` with:
   - Business name, phone, email, address
   - City-specific service areas
   - Brand colors (primary, secondary, accent)
   - Testimonials (template examples)
3. Find and add relevant Unsplash images for:
   - Hero background
   - About section
   - Gallery (6 project photos)
4. Create/update logo (SVG or stock image)
5. Push to GitHub as `[business-name]-painting`
6. Deploy to Vercel with live preview link

### Option B: Manual Setup

If you want to customize further after initial setup:

1. **Edit images in `site-config.json`:**
   - Find better Unsplash photos matching the client's aesthetic
   - Update the photo IDs in each image URL

2. **Replace with client photos later:**
   - Client provides actual project photos
   - Upload to `assets/images/`
   - Update URLs in config

3. **Customize everything else:**
   - Fonts: Edit Google Fonts link in `index.html`
   - Layout: Modify `css/styles.css`
   - Content: Update `site-config.json`

### Complete Site Example

A fully configured template will have:
- ✅ Business name, phone, email, address
- ✅ Brand colors (primary, secondary, accent)
- ✅ Logo
- ✅ Hero image (full-width background)
- ✅ About section image
- ✅ 6 gallery images (recent work examples)
- ✅ Service list (customizable)
- ✅ Testimonials
- ✅ Service areas (cities served)
- ✅ FAQ answers
- ✅ Contact form (ready for JotForm)

---

---

## Complete Workflow: From Template to Live Client Site

### Step 1: Show Client the Template
Share the live template: **https://painting-contractor-template-ao6oywzng.vercel.app/**

Say: *"This is the template. Once we customize it with your business info, colors, and photos, your site will look like this."*

### Step 2: Gather Client Information
You'll need:
- **Business name** (e.g., "Fresh Coat Pro")
- **Phone number** (e.g., "720-555-1234")
- **Email** (e.g., "hello@freshcoat.com")
- **Address** (street, city, state, zip)
- **Brand colors** (primary, secondary - e.g., "green and dark green")
- **Service areas** (cities served)
- **About text** (brief description of the company)
- **Testimonials** (optional - can use template examples initially)
- **Logo** (optional - if they have one. We can create an SVG or use an image)

### Step 3: Tell Claude to Create the Site
Once you have the info, tell me:

```
New painter site:
Business: Fresh Coat Pro
Phone: 720-555-1234
Email: hello@freshcoat.com
Address: 456 Main St, Denver, CO 80202
Service areas: Denver, Boulder, Aurora, Longmont
Primary color: #059669 (green)
Secondary color: #064e3b (dark green)
About: Fresh Coat Pro has been serving Denver metro for 12 years with quality interior and exterior painting services.
```

### Step 4: I Will Automatically:
1. Clone the template
2. Update `site-config.json` with all business info
3. Find matching Unsplash images for:
   - Hero background (professional painting/home image)
   - About section image
   - 6 gallery images (recent work examples)
4. Customize colors to the brand palette
5. Create/update logo
6. Push to a new GitHub repo: `fresh-coat-pro-painting`
7. Deploy to Vercel
8. Give you a live preview URL

### Step 5: Review & Launch
- Review the live site
- Make any adjustments to copy/colors/images
- Add client's real photos when available
- Launch with client's custom domain (optional)

---

## License

Free to use for client projects.
