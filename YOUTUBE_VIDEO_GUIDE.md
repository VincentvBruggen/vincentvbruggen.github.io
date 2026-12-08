# Using YouTube Videos in Project Pages

## Why YouTube?
Large MP4 files exceed GitHub's file size limits. Embedding YouTube videos keeps the repository lightweight and provides smooth streaming.

## How to Embed in Markdown

Paste any YouTube watch or share URL on its own line in a `src/content/projects/<slug>.md` file:

```markdown
https://www.youtube.com/watch?v=YOUR_VIDEO_ID
```

Or using the short share URL:

```markdown
https://youtu.be/YOUR_VIDEO_ID
```

The `MarkdownRenderer` component automatically detects standalone YouTube links and renders a responsive 16:9 embed. You can also set `image` in YAML frontmatter to a YouTube URL if you want a video in the project hero.

## Guidelines for Local Media
- **GIFs**: Keep small GIFs in `public/projectAssets/...` and embed via `![alt](/projectAssets/.../demo.gif)`
- **Small MP4/WebM (< 10MB)**: Link directly on its own line `[Demo](/projectAssets/.../clip.mp4)`
- **Large gameplay videos (> 50MB)**: Upload as Unlisted on YouTube and paste the URL in Markdown
