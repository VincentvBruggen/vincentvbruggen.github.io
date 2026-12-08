import { parseFrontmatter } from '../utils/parseFrontmatter';

export type ProjectStatus = 'Completed' | 'Prototype' | 'In Progress';

export interface ProjectSummary {
    slug: string;
    order: number;
    title: string;
    description: string;
    image: string;
    tech: string[];
    status?: ProjectStatus;
    githubUrl?: string;
    liveUrl?: string;
    imageClassName?: string;
}

export interface ProjectEntry extends ProjectSummary {
    tools?: string[];
    date?: string;
    duration?: string;
    teamSize?: string;
    role?: string;
    content: string;
}

type RawFrontmatter = Partial<Omit<ProjectEntry, 'content'>>;

const markdownModules = import.meta.glob('../content/projects/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
}) as Record<string, string>;

function extractSlugFromPath(filePath: string): string {
    const fileName = filePath.split('/').pop() ?? filePath;
    return fileName.replace(/\.md$/i, '');
}

function toStringArray(value: unknown): string[] {
    if (!Array.isArray(value)) return [];
    return value.filter((item): item is string => typeof item === 'string');
}

function loadProjects(): ProjectEntry[] {
    return Object.entries(markdownModules)
        .map(([path, raw]) => {
            const { data, content } = parseFrontmatter<RawFrontmatter>(raw);
            const fallbackSlug = extractSlugFromPath(path);

            return {
                slug: typeof data.slug === 'string' && data.slug.trim() ? data.slug.trim() : fallbackSlug,
                order: typeof data.order === 'number' ? data.order : 999,
                title: typeof data.title === 'string' ? data.title : fallbackSlug,
                description: typeof data.description === 'string' ? data.description : '',
                image: typeof data.image === 'string' ? data.image : '',
                tech: toStringArray(data.tech),
                tools: data.tools ? toStringArray(data.tools) : undefined,
                status: data.status,
                date: typeof data.date === 'string' ? data.date : undefined,
                duration: typeof data.duration === 'string' ? data.duration : undefined,
                teamSize: typeof data.teamSize === 'string' ? data.teamSize : undefined,
                role: typeof data.role === 'string' ? data.role : undefined,
                githubUrl: typeof data.githubUrl === 'string' ? data.githubUrl : undefined,
                liveUrl: typeof data.liveUrl === 'string' ? data.liveUrl : undefined,
                imageClassName: typeof data.imageClassName === 'string' ? data.imageClassName : undefined,
                content,
            };
        })
        .sort((a, b) => a.order - b.order);
}

export const projects: ProjectEntry[] = loadProjects();

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
    return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
    prev: ProjectEntry | null;
    next: ProjectEntry | null;
} {
    const index = projects.findIndex((project) => project.slug === slug);
    if (index === -1) {
        return { prev: null, next: null };
    }

    return {
        prev: index > 0 ? projects[index - 1] : null,
        next: index < projects.length - 1 ? projects[index + 1] : null,
    };
}
