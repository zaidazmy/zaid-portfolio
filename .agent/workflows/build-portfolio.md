---
description: 
---

---
name: Build Portfolio + Blog Website
description: Full build of Zaid Azmy portfolio and blog
---

# // turbo-all

## Steps

### Step 1: Verify environment
Run `npm run dev` — verify project starts clean. Check .env.local exists.

### Step 2: Foundation
tailwind.config.ts, globals.css, types/index.ts, lib/utils.ts,
lib/supabase/client.ts, lib/supabase/server.ts, middleware.ts

### Step 3: Lib layer
lib/queries/projects.ts, blog_posts.ts, blog_categories.ts,
services.ts, testimonials.ts, settings.ts
lib/email.ts
lib/hooks/useKonamiCode.ts, useMagneticButton.ts, useToast.ts

### Step 4: UI components
Button.tsx, Badge.tsx, SectionLabel.tsx, ImagePlaceholder.tsx, Toast.tsx

### Step 5: Layout components
CustomCursor.tsx, ScrollProgress.tsx, Navbar.tsx, Footer.tsx, PageTransition.tsx

### Step 6: Home components
Hero.tsx, Stats.tsx, FeaturedWork.tsx, FeaturedPosts.tsx,
ServicesPreview.tsx, AboutTeaser.tsx, CtaSection.tsx

### Step 7: Portfolio components
ProjectCard.tsx, ProjectGrid.tsx, CategoryFilter.tsx,
ProjectGallery.tsx, ProjectHeader.tsx, ProjectMeta.tsx

### Step 8: Blog components
PostCard.tsx, PostGrid.tsx, BlogCategoryFilter.tsx,
PostHeader.tsx, PostBody.tsx, TableOfContents.tsx,
RelatedPosts.tsx, ShareButtons.tsx

### Step 9: Admin components
AdminSidebar.tsx, ProjectForm.tsx, BlogPostForm.tsx,
ServiceForm.tsx, TestimonialForm.tsx, ImageUploader.tsx,
RichEditor.tsx, DraggableList.tsx, DataTable.tsx

### Step 10: Public pages
app/layout.tsx, app/globals.css, app/page.tsx,
app/about/page.tsx,
app/portfolio/page.tsx, app/portfolio/[slug]/page.tsx,
app/blog/page.tsx, app/blog/[slug]/page.tsx,
app/blog/category/[category]/page.tsx,
app/services/page.tsx, app/contact/page.tsx,
app/api/contact/route.ts, app/api/blog/views/route.ts

### Step 11: Admin pages
app/admin/login/page.tsx, app/admin/layout.tsx, app/admin/page.tsx,
app/admin/projects/page.tsx, app/admin/projects/new/page.tsx,
app/admin/projects/[id]/page.tsx,
app/admin/blog/page.tsx, app/admin/blog/new/page.tsx,
app/admin/blog/[id]/page.tsx,
app/admin/services/page.tsx, app/admin/testimonials/page.tsx,
app/admin/settings/page.tsx, app/admin/messages/page.tsx

### Step 12: Build check
Run `npm run build` — fix ALL TypeScript and build errors.

### Step 13: Browser verification
Run `npm run dev`, open browser at http://localhost:3000.
Verify: homepage, all portfolio pages, all blog pages, admin login,
create test blog post, verify it appears on /blog.
Record walkthrough video. Report any issues.