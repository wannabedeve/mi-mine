# Project video popup integration

## Files
- `Proj.tsx`: your project page with a LinkedIn video modal.
- `proj.scss`: your original page styles plus popup and video-button styles.

## Install
1. Replace your existing page component with `Proj.tsx` (rename it to match your current filename if needed).
2. Replace/update the corresponding `proj.scss` with the included file.
3. Keep your existing project images under `public/images/projects/`.

## Video mapping
The E-Commerce Platform has one LinkedIn demo, and Blogging & Content Management has four. Other projects have no video button until you add a verified video URL to that project's `videos` array.

To add a video to a project:
```tsx
videos: [
  {
    src: 'https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:YOUR_POST_ID?compact=1',
    title: 'Your project video title',
  },
],
```
The modal closes using the close button, Escape key, or clicking the backdrop. LinkedIn may restrict some embedded posts; the modal includes an external LinkedIn link as a fallback.
