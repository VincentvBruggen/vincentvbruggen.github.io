import { parse } from 'yaml';

export interface ParsedMarkdown<T extends Record<string, unknown>> {
    data: Partial<T>;
    content: string;
}

const FRONTMATTER_REGEX = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

/**
 * Parses YAML frontmatter and the remaining Markdown body from a raw string.
 * Supports both LF and CRLF line endings without Node-only globals.
 */
export function parseFrontmatter<T extends Record<string, unknown>>(raw: string): ParsedMarkdown<T> {
    const match = raw.match(FRONTMATTER_REGEX);
    if (!match) {
        return { data: {}, content: raw.trim() };
    }

    const [, yamlBlock, body] = match;
    const parsed = parse(yamlBlock);
    const data = parsed && typeof parsed === 'object' ? (parsed as Partial<T>) : {};

    return {
        data,
        content: body.trim(),
    };
}
