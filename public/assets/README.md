# Assets

| Path | Content |
| --- | --- |
| `profile.webp` | Portrait (path set in `src/data/site.ts`) |
| `projects/` | Project images (SVG diagrams, or photos and screenshots) |

Project images are configured in `src/data/images.ts`, one entry per project id. To use a photo or screenshot, place the file in `projects/` and update `src`:

```ts
'jetrover': { src: '/assets/projects/jetrover.jpg', alt: 'JetRover running SLAM in the lab' },
```
