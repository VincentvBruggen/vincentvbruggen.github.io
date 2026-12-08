import React, { useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaChevronUp, FaCode, FaCopy, FaCheck } from 'react-icons/fa';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { riderTheme } from '../styles/riderTheme';
import { getYouTubeVideoId, isVideoFile, isYouTubeUrl } from '../utils/media';

interface MarkdownRendererProps {
    content: string;
    onOpenMedia?: (src: string) => void;
}

interface HastText {
    type: 'text';
    value: string;
}

interface HastElement {
    type: 'element';
    tagName: string;
    properties?: {
        className?: string[] | string;
        href?: string;
        src?: string;
        alt?: string;
    };
    data?: {
        meta?: string;
    };
    children?: Array<HastElement | HastText | { type: string; value?: string }>;
}

function extractTextFromHast(node: HastElement | HastText | { type: string; value?: string }): string {
    if ('value' in node && typeof node.value === 'string') {
        return node.value;
    }
    if ('children' in node && Array.isArray(node.children)) {
        return node.children.map(extractTextFromHast).join('');
    }
    return '';
}

function parseCodeMeta(meta?: string): { title?: string; collapsible: boolean; defaultOpen: boolean } {
    if (!meta) {
        return { collapsible: false, defaultOpen: true };
    }

    const titleMatch = meta.match(/title="([^"]+)"/) ?? meta.match(/title='([^']+)'/);
    const title = titleMatch?.[1];
    const collapsible = /\bcollapsible\b|\bcollapsed\b/.test(meta);
    const defaultOpen = /\bopen\b/.test(meta);

    return { title, collapsible, defaultOpen };
}

interface CodeBlockCardProps {
    code: string;
    language: string;
    title?: string;
    collapsible: boolean;
    defaultOpen: boolean;
}

const CodeBlockCard: React.FC<CodeBlockCardProps> = ({
    code,
    language,
    title,
    collapsible,
    defaultOpen,
}) => {
    const [isOpen, setIsOpen] = useState(collapsible ? defaultOpen : true);
    const [copied, setCopied] = useState(false);

    const handleCopy = async (e: React.MouseEvent) => {
        e.stopPropagation();
        try {
            await navigator.clipboard.writeText(code);
            setCopied(true);
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard access may be unavailable in restricted contexts
        }
    };

    const codeBody = (
        <CodeBlock>
            <CodeHeader>
                <CodeLanguage>{language}</CodeLanguage>
                <CopyButton type="button" onClick={handleCopy} aria-label={`Copy ${language} code`}>
                    {copied ? <><FaCheck /> Copied</> : <><FaCopy /> Copy</>}
                </CopyButton>
            </CodeHeader>
            <CodeContent>
                <SyntaxHighlighter
                    language={language}
                    // eslint-disable-next-line @typescript-eslint/no-explicit-any
                    style={riderTheme as any}
                    customStyle={{ margin: 0, backgroundColor: 'transparent' } as React.CSSProperties}
                >
                    {code}
                </SyntaxHighlighter>
            </CodeContent>
        </CodeBlock>
    );

    if (!collapsible) {
        return (
            <StandaloneCodeWrapper>
                {title && (
                    <StandaloneCodeTitle>
                        <FaCode /> {title}
                    </StandaloneCodeTitle>
                )}
                {codeBody}
            </StandaloneCodeWrapper>
        );
    }

    return (
        <CodeToggleWrapper>
            <CodeToggleHeader type="button" onClick={() => setIsOpen((prev) => !prev)} aria-expanded={isOpen}>
                <CodeToggleTitle>
                    <FaCode /> {title || `${language.toUpperCase()} Snippet`}
                </CodeToggleTitle>
                <ChevronIcon>{isOpen ? <FaChevronUp /> : <FaChevronDown />}</ChevronIcon>
            </CodeToggleHeader>

            <AnimatePresence initial={false}>
                {isOpen && (
                    <CodeToggleContent
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                    >
                        <CodeToggleInner>{codeBody}</CodeToggleInner>
                    </CodeToggleContent>
                )}
            </AnimatePresence>
        </CodeToggleWrapper>
    );
};

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, onOpenMedia }) => {
    const components: Components = {
        h2: ({ children }) => <SectionHeading>{children}</SectionHeading>,
        h3: ({ children }) => <SubHeading>{children}</SubHeading>,
        h4: ({ children }) => <SmallHeading>{children}</SmallHeading>,
        p: ({ node, children }) => {
            const rawChildren = (node?.children ?? []) as Array<HastElement | HastText>;
            const meaningful = rawChildren.filter(
                (child) => !(child.type === 'text' && child.value.trim() === '')
            );

            // Render multiple images in the same paragraph as a responsive gallery grid
            if (
                meaningful.length > 1 &&
                meaningful.every((child) => child.type === 'element' && child.tagName === 'img')
            ) {
                return <MediaGrid>{children}</MediaGrid>;
            }

            // Render a single standalone image cleanly without paragraph spacing constraints
            if (
                meaningful.length === 1 &&
                meaningful[0].type === 'element' &&
                meaningful[0].tagName === 'img'
            ) {
                return <SingleMediaBlock>{children}</SingleMediaBlock>;
            }

            // Auto-embed standalone YouTube URLs or local video links
            if (
                meaningful.length === 1 &&
                meaningful[0].type === 'element' &&
                meaningful[0].tagName === 'a'
            ) {
                const href = meaningful[0].properties?.href;
                if (typeof href === 'string') {
                    if (isYouTubeUrl(href)) {
                        const videoId = getYouTubeVideoId(href);
                        if (videoId) {
                            return (
                                <YouTubeEmbed>
                                    <iframe
                                        src={`https://www.youtube.com/embed/${videoId}`}
                                        title="Project video"
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </YouTubeEmbed>
                            );
                        }
                    }

                    if (isVideoFile(href)) {
                        return (
                            <StandaloneVideoWrapper>
                                <video src={href} controls playsInline />
                            </StandaloneVideoWrapper>
                        );
                    }
                }
            }

            return <Paragraph>{children}</Paragraph>;
        },
        ul: ({ children }) => <BulletList>{children}</BulletList>,
        ol: ({ children }) => <OrderedList>{children}</OrderedList>,
        li: ({ children }) => <ListItem>{children}</ListItem>,
        blockquote: ({ children }) => <Blockquote>{children}</Blockquote>,
        a: ({ href, children }) => {
            const isExternal = typeof href === 'string' && /^https?:\/\//i.test(href);
            return (
                <StyledLink
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                >
                    {children}
                </StyledLink>
            );
        },
        img: ({ src, alt }) => {
            if (!src) return null;
            return (
                <MediaCard
                    type="button"
                    onClick={() => onOpenMedia?.(src)}
                    aria-label={alt ? `Expand image: ${alt}` : 'Expand image'}
                >
                    <img src={src} alt={alt ?? ''} loading="lazy" />
                </MediaCard>
            );
        },
        table: ({ children }) => (
            <TableScroll>
                <StyledTable>{children}</StyledTable>
            </TableScroll>
        ),
        hr: () => <Divider />,
        code: ({ className, children, ...props }) => (
            <InlineCode className={className} {...props}>
                {children}
            </InlineCode>
        ),
        pre: ({ node, children }) => {
            const firstChild = (node?.children?.[0] ?? null) as HastElement | null;
            if (!firstChild || firstChild.type !== 'element' || firstChild.tagName !== 'code') {
                return <pre>{children}</pre>;
            }

            const classNames = firstChild.properties?.className;
            const classList = Array.isArray(classNames)
                ? classNames
                : typeof classNames === 'string'
                  ? [classNames]
                  : [];
            const langClass = classList.find((cls) => cls.startsWith('language-'));
            const language = langClass ? langClass.replace('language-', '') : 'text';

            const codeString = extractTextFromHast(firstChild).replace(/\n$/, '');
            const { title, collapsible, defaultOpen } = parseCodeMeta(firstChild.data?.meta);

            return (
                <CodeBlockCard
                    code={codeString}
                    language={language}
                    title={title}
                    collapsible={collapsible}
                    defaultOpen={defaultOpen}
                />
            );
        },
    };

    return (
        <MarkdownContainer>
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                {content}
            </ReactMarkdown>
        </MarkdownContainer>
    );
};

// === STYLED COMPONENTS ===

const MarkdownContainer = styled.div`
    display: flex;
    flex-direction: column;
    gap: 18px;
`;

const SectionHeading = styled.h2`
    font-size: 2rem;
    margin-top: 32px;
    margin-bottom: 12px;
    color: ${({ theme }) => theme.colors.primary};
    position: relative;
    text-shadow: none;

    &:first-child {
        margin-top: 0;
    }

    &::after {
        content: '';
        position: absolute;
        bottom: -8px;
        left: 0;
        width: 60px;
        height: 3px;
        background: ${({ theme }) => theme.colors.secondary};
        box-shadow: 0 0 8px ${({ theme }) => theme.colors.secondary};
    }
`;

const SubHeading = styled.h3`
    font-size: 1.35rem;
    margin-top: 16px;
    margin-bottom: 4px;
    color: ${({ theme }) => theme.colors.text};
    text-shadow: none;
`;

const SmallHeading = styled.h4`
    font-size: 1.1rem;
    margin-top: 12px;
    color: ${({ theme }) => theme.colors.primary};
    text-shadow: none;
`;

const Paragraph = styled.p`
    font-size: 1.05rem;
    line-height: 1.75;
    color: ${({ theme }) => theme.colors.textDark};
    max-width: 850px;
`;

const BulletList = styled.ul`
    list-style: none;
    display: grid;
    gap: 10px;
    max-width: 850px;
    padding-left: 0;

    li::before {
        content: '•';
        color: ${({ theme }) => theme.colors.primary};
        font-weight: bold;
        margin-right: 10px;
    }
`;

const OrderedList = styled.ol`
    display: grid;
    gap: 10px;
    max-width: 850px;
    padding-left: 22px;
    color: ${({ theme }) => theme.colors.textDark};
`;

const ListItem = styled.li`
    color: ${({ theme }) => theme.colors.textDark};
    line-height: 1.65;
`;

const Blockquote = styled.blockquote`
    border-left: 3px solid ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.cardBg};
    padding: 14px 18px;
    border-radius: 0 8px 8px 0;
    color: ${({ theme }) => theme.colors.textDark};
    max-width: 850px;
`;

const StyledLink = styled.a`
    color: ${({ theme }) => theme.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;

    &:hover {
        color: ${({ theme }) => theme.colors.secondary};
    }
`;

const MediaGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: ${({ theme }) => theme.spacing.medium};
    margin: 8px 0;
`;

const SingleMediaBlock = styled.div`
    margin: 8px 0;
    max-width: 640px;
`;

const MediaCard = styled.button`
    display: block;
    width: 100%;
    padding: 0;
    border: 1px solid ${({ theme }) => theme.colors.primary}25;
    border-radius: 8px;
    overflow: hidden;
    background: ${({ theme }) => theme.colors.cardBg};
    cursor: zoom-in;
    transition: transform 0.2s ease, border-color 0.2s ease;

    &:hover {
        transform: translateY(-2px);
        border-color: ${({ theme }) => theme.colors.primary};
    }

    img {
        width: 100%;
        height: auto;
        max-height: 440px;
        object-fit: cover;
        display: block;
    }
`;

const YouTubeEmbed = styled.div`
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    width: 100%;
    max-width: 850px;
    border-radius: 8px;
    border: 1px solid ${({ theme }) => theme.colors.primary}25;
    margin: 8px 0;

    iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border: 0;
    }
`;

const StandaloneVideoWrapper = styled.div`
    max-width: 850px;
    border-radius: 8px;
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.primary}25;
    margin: 8px 0;

    video {
        width: 100%;
        height: auto;
        display: block;
    }
`;

const TableScroll = styled.div`
    overflow-x: auto;
    max-width: 100%;
`;

const StyledTable = styled.table`
    width: 100%;
    max-width: 850px;
    border-collapse: collapse;
    font-size: 0.95rem;

    th,
    td {
        padding: 10px 14px;
        border: 1px solid ${({ theme }) => theme.colors.primary}25;
        text-align: left;
    }

    th {
        background: ${({ theme }) => theme.colors.cardBg};
        color: ${({ theme }) => theme.colors.primary};
        font-family: ${({ theme }) => theme.fonts.code};
    }

    td {
        color: ${({ theme }) => theme.colors.textDark};
    }
`;

const Divider = styled.hr`
    border: none;
    border-top: 1px solid ${({ theme }) => theme.colors.primary}20;
    margin: 16px 0;
`;

const InlineCode = styled.code`
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.9em;
    background: ${({ theme }) => theme.colors.primary}18;
    color: ${({ theme }) => theme.colors.primary};
    padding: 2px 6px;
    border-radius: 4px;
`;

const StandaloneCodeWrapper = styled.div`
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin: 6px 0;
`;

const StandaloneCodeTitle = styled.div`
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: ${({ theme }) => theme.fonts.code};
    font-weight: bold;
    color: ${({ theme }) => theme.colors.text};
`;

const CodeToggleWrapper = styled.div`
    border: 1px solid ${({ theme }) => theme.colors.primary}25;
    border-radius: 8px;
    background: ${({ theme }) => theme.colors.cardBg};
    overflow: hidden;
    margin: 6px 0;
`;

const CodeToggleHeader = styled.button`
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: ${({ theme }) => theme.spacing.medium};
    background: none;
    border: none;
    color: ${({ theme }) => theme.colors.text};
    cursor: pointer;
    transition: background-color 0.2s ease;
    text-align: left;

    &:hover {
        background: ${({ theme }) => theme.colors.primary}10;
    }
`;

const CodeToggleTitle = styled.div`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.small};
    font-family: ${({ theme }) => theme.fonts.code};
    font-weight: bold;
    font-size: 1.05rem;
`;

const ChevronIcon = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    display: flex;
    align-items: center;
`;

const CodeToggleContent = styled(motion.div)`
    overflow: hidden;
`;

const CodeToggleInner = styled.div`
    padding: 0 ${({ theme }) => theme.spacing.medium} ${({ theme }) => theme.spacing.medium};
`;

const CodeBlock = styled.div`
    background: #1a1a2e;
    border-radius: 6px;
    overflow: hidden;
    border: 1px solid ${({ theme }) => theme.colors.primary}30;
`;

const CodeHeader = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: ${({ theme }) => theme.colors.primary}20;
    padding: 8px ${({ theme }) => theme.spacing.medium};
    border-bottom: 1px solid ${({ theme }) => theme.colors.primary}30;
`;

const CodeLanguage = styled.span`
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.8rem;
    color: ${({ theme }) => theme.colors.primary};
    text-transform: uppercase;
    font-weight: bold;
`;

const CopyButton = styled.button`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 4px 10px;
    border-radius: 4px;
    border: 1px solid ${({ theme }) => theme.colors.primary}40;
    background: ${({ theme }) => theme.colors.background}80;
    color: ${({ theme }) => theme.colors.text};
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.78rem;
    cursor: pointer;
    transition: all 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.primary};
        color: ${({ theme }) => theme.colors.primary};
    }
`;

const CodeContent = styled.div`
    padding: ${({ theme }) => theme.spacing.medium};
    overflow-x: auto;

    pre {
        margin: 0;
        font-family: ${({ theme }) => theme.fonts.code};
        font-size: 0.9rem;
        line-height: 1.5;

        code {
            color: ${({ theme }) => theme.colors.text};
            white-space: pre;
        }
    }
`;
