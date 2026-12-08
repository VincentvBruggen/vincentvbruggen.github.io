# Adding a New Project Page (Markdown Workflow)

Each project in the portfolio lives in a single Markdown file inside `src/content/projects/`. That single file powers **both** the project card on the home page and the full `/projects/<slug>` detail page.

## How to Create a New Project

1. **Copy the template**: Copy `project-template.md` to `src/content/projects/<slug>.md`
   - Example: `src/content/projects/dungeon-crawler.md`
2. **Fill in the YAML frontmatter**:
   - `slug`: URL identifier (defaults to the filename if omitted)
   - `order`: Display order on the home page (lower numbers appear first)
   - `title`: Project title
   - `status`: `Completed`, `Prototype`, or `In Progress`
   - `description`: Short summary shown on the project card
   - `image`: Thumbnail/hero image path (e.g., `/assets/images/my-game.png`)
   - `tech`: Primary technologies (also used for card badges and home-page filters)
   - `tools`: Optional additional tools shown on the detail page
   - `date`, `duration`, `teamSize`, `role`: Optional metadata shown in the project hero
   - `githubUrl`, `liveUrl`: Optional links
3. **Write the Markdown body**:
   - Use standard `##` headings, bullet lists, and paragraphs
   - Put multiple `![alt](/path.png)` images on the same paragraph line (separated by spaces) to display them in a responsive grid
   - Paste a standalone YouTube URL on its own line to automatically embed a 16:9 player
   - Add `title="My Script" collapsible` to a fenced code block to render an expandable code accordion with JetBrains Rider syntax highlighting and a copy button:

````markdown
```csharp title="Player Controller" collapsible
public class PlayerController : MonoBehaviour
{
    // Your code here
}
```
````
