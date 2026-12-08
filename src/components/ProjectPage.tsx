import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FaGithub,
    FaExternalLinkAlt,
    FaCalendar,
    FaUsers,
    FaClock,
    FaArrowLeft,
    FaArrowRight,
} from 'react-icons/fa';
import { getAdjacentProjects, type ProjectEntry, type ProjectStatus } from '../data/projects';
import { MarkdownRenderer } from './MarkdownRenderer';
import { getYouTubeVideoId, isGifFile, isVideoFile, isYouTubeUrl } from '../utils/media';

interface ProjectPageProps {
    project: ProjectEntry;
}

export default function ProjectPage({ project }: ProjectPageProps) {
    const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
    const {
        slug,
        title,
        image,
        tech,
        tools = [],
        status,
        githubUrl,
        liveUrl,
        duration,
        teamSize,
        date,
        role,
        content,
    } = project;

    const { prev, next } = getAdjacentProjects(slug);

    // Deduplicate tools against primary tech stack case-insensitively
    const techLower = new Set(tech.map((t) => t.toLowerCase()));
    const additionalTools = tools.filter((tool) => !techLower.has(tool.toLowerCase()));

    useEffect(() => {
        if (!selectedMedia) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                setSelectedMedia(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [selectedMedia]);

    const openModal = (src: string) => {
        if (!src || isYouTubeUrl(src)) {
            return;
        }

        if (isVideoFile(src) || isGifFile(src)) {
            setSelectedMedia(src);
            return;
        }

        const img = new Image();
        img.onload = () => setSelectedMedia(src);
        img.onerror = () => setSelectedMedia(src);
        img.src = src;
    };

    const canExpandHero = Boolean(image && !isYouTubeUrl(image) && !isVideoFile(image));

    return (
        <PageContainer>
            <ProjectContent>
                {/* Hero Section */}
                <HeroSection>
                    <HeroImage
                        $clickable={canExpandHero}
                        onClick={canExpandHero ? () => openModal(image) : undefined}
                    >
                        {image ? (
                            isVideoFile(image) ? (
                                <video src={image} autoPlay loop muted playsInline />
                            ) : isYouTubeUrl(image) ? (
                                <YouTubeEmbed>
                                    <iframe
                                        src={`https://www.youtube.com/embed/${getYouTubeVideoId(image)}`}
                                        title={title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    />
                                </YouTubeEmbed>
                            ) : (
                                <img src={image} alt={title} />
                            )
                        ) : (
                            <ImagePlaceholder>{title}</ImagePlaceholder>
                        )}
                    </HeroImage>

                    <HeroContent>
                        {status && <StatusBadge $status={status}>{status}</StatusBadge>}
                        <ProjectTitle>{title}</ProjectTitle>
                        {(date || duration || teamSize) && (
                            <ProjectMeta>
                                {date && (
                                    <MetaItem>
                                        <FaCalendar /> {date}
                                    </MetaItem>
                                )}
                                {duration && (
                                    <MetaItem>
                                        <FaClock /> {duration}
                                    </MetaItem>
                                )}
                                {teamSize && (
                                    <MetaItem>
                                        <FaUsers /> {teamSize}
                                    </MetaItem>
                                )}
                            </ProjectMeta>
                        )}
                        {role && <Role>Role: {role}</Role>}

                        {(tech.length > 0 || additionalTools.length > 0) && (
                            <TechGrid>
                                {tech.map((technology) => (
                                    <TechItem key={technology} $primary>
                                        {technology}
                                    </TechItem>
                                ))}
                                {additionalTools.map((tool) => (
                                    <TechItem key={`tool-${tool}`}>{tool}</TechItem>
                                ))}
                            </TechGrid>
                        )}
                    </HeroContent>
                </HeroSection>

                {/* Markdown Content */}
                <MainContent>
                    <MarkdownRenderer content={content} onOpenMedia={openModal} />

                    {/* External Links */}
                    {(githubUrl || liveUrl) && (
                        <FooterSection>
                            <SectionTitle>Project Links</SectionTitle>
                            <ProjectLinks>
                                {githubUrl && (
                                    <ProjectLink href={githubUrl} target="_blank" rel="noopener noreferrer">
                                        <FaGithub /> View Source Code
                                    </ProjectLink>
                                )}
                                {liveUrl && (
                                    <ProjectLink href={liveUrl} target="_blank" rel="noopener noreferrer">
                                        <FaExternalLinkAlt /> Play Game
                                    </ProjectLink>
                                )}
                            </ProjectLinks>
                        </FooterSection>
                    )}

                    {/* Adjacent Project Navigation */}
                    {(prev || next) && (
                        <ProjectNav aria-label="Project navigation">
                            {prev ? (
                                <NavCard to={`/projects/${prev.slug}`}>
                                    <NavLabel>
                                        <FaArrowLeft /> Previous Project
                                    </NavLabel>
                                    <NavTitle>{prev.title}</NavTitle>
                                </NavCard>
                            ) : (
                                <div />
                            )}
                            {next && (
                                <NavCard to={`/projects/${next.slug}`} $alignRight>
                                    <NavLabel>
                                        Next Project <FaArrowRight />
                                    </NavLabel>
                                    <NavTitle>{next.title}</NavTitle>
                                </NavCard>
                            )}
                        </ProjectNav>
                    )}
                </MainContent>
            </ProjectContent>

            {/* Lightbox Modal */}
            <AnimatePresence>
                {selectedMedia && (
                    <ModalBackdrop
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedMedia(null)}
                    >
                        <ModalContent
                            initial={{ scale: 0.85, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.85, opacity: 0 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            {isVideoFile(selectedMedia) ? (
                                <ModalVideo src={selectedMedia} controls autoPlay />
                            ) : (
                                <ModalImage src={selectedMedia} alt="Expanded project media" />
                            )}
                            <CloseButton
                                type="button"
                                aria-label="Close media preview"
                                onClick={() => setSelectedMedia(null)}
                            >
                                &times;
                            </CloseButton>
                        </ModalContent>
                    </ModalBackdrop>
                )}
            </AnimatePresence>
        </PageContainer>
    );
}

// === STYLED COMPONENTS ===

const PageContainer = styled.div`
    min-height: 100vh;
    background: transparent;
    color: ${({ theme }) => theme.colors.text};
    padding-top: 84px;
    padding-bottom: 60px;
`;

const ProjectContent = styled.div`
    max-width: 1100px;
    margin: 0 auto;
    padding: ${({ theme }) => theme.spacing.large};

    @media (max-width: 600px) {
        padding: ${({ theme }) => theme.spacing.medium};
    }
`;

const HeroSection = styled.div`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${({ theme }) => theme.spacing.large};
    align-items: center;
    margin-bottom: 64px;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        text-align: center;
        gap: ${({ theme }) => theme.spacing.medium};
    }
`;

const HeroImage = styled.div<{ $clickable?: boolean }>`
    border-radius: 10px;
    overflow: hidden;
    position: relative;
    border: 1px solid ${({ theme }) => theme.colors.primary}25;
    background: ${({ theme }) => theme.colors.cardBg};
    cursor: ${({ $clickable }) => ($clickable ? 'zoom-in' : 'default')};

    img,
    video {
        width: 100%;
        height: auto;
        display: block;
    }
`;

const ImagePlaceholder = styled.div`
    aspect-ratio: 16/9;
    background: ${({ theme }) => theme.colors.cardBg};
    display: flex;
    align-items: center;
    justify-content: center;
    border: 2px dashed ${({ theme }) => theme.colors.primary};
    border-radius: 10px;
    font-size: 1.5rem;
    color: ${({ theme }) => theme.colors.textDark};
`;

const HeroContent = styled.div`
    @media (max-width: 900px) {
        order: -1;
    }
`;

const StatusBadge = styled.span<{ $status: ProjectStatus }>`
    display: inline-block;
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.78rem;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    padding: 4px 10px;
    border-radius: 999px;
    margin-bottom: 12px;
    background: ${({ theme, $status }) =>
        $status === 'Completed'
            ? theme.colors.primary + '20'
            : $status === 'Prototype'
              ? theme.colors.secondary + '20'
              : theme.colors.textDark + '20'};
    color: ${({ theme, $status }) =>
        $status === 'Completed'
            ? theme.colors.primary
            : $status === 'Prototype'
              ? theme.colors.secondary
              : theme.colors.text};
    border: 1px solid
        ${({ theme, $status }) =>
            $status === 'Completed'
                ? theme.colors.primary + '50'
                : $status === 'Prototype'
                  ? theme.colors.secondary + '50'
                  : theme.colors.textDark + '40'};
`;

const ProjectTitle = styled.h1`
    font-size: clamp(2rem, 5vw, 3.2rem);
    margin-bottom: ${({ theme }) => theme.spacing.medium};
    color: ${({ theme }) => theme.colors.text};
    text-shadow: none;
`;

const ProjectMeta = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: ${({ theme }) => theme.spacing.medium};
    margin-bottom: ${({ theme }) => theme.spacing.medium};

    @media (max-width: 900px) {
        justify-content: center;
    }
`;

const MetaItem = styled.div`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.small};
    font-family: ${({ theme }) => theme.fonts.code};
    color: ${({ theme }) => theme.colors.textDark};
    font-size: 0.9rem;
`;

const Role = styled.div`
    color: ${({ theme }) => theme.colors.primary};
    font-weight: bold;
    margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const TechGrid = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: ${({ theme }) => theme.spacing.small};

    @media (max-width: 900px) {
        justify-content: center;
    }
`;

const TechItem = styled.span<{ $primary?: boolean }>`
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.85rem;
    padding: 5px 11px;
    border-radius: 5px;
    background: ${({ theme, $primary }) =>
        $primary ? theme.colors.primary + '20' : theme.colors.cardBg};
    color: ${({ theme, $primary }) =>
        $primary ? theme.colors.primary : theme.colors.textDark};
    border: 1px solid
        ${({ theme, $primary }) =>
            $primary ? theme.colors.primary + '45' : theme.colors.textDark + '25'};
`;

const MainContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 48px;
`;

const FooterSection = styled.div`
    border-top: 1px solid ${({ theme }) => theme.colors.primary}20;
    padding-top: 36px;
`;

const SectionTitle = styled.h2`
    font-size: 2rem;
    margin-bottom: ${({ theme }) => theme.spacing.large};
    color: ${({ theme }) => theme.colors.primary};
    position: relative;
    text-shadow: none;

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

const YouTubeEmbed = styled.div`
    position: relative;
    padding-bottom: 56.25%;
    height: 0;
    overflow: hidden;
    width: 100%;

    iframe {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }
`;

const ProjectLinks = styled.div`
    display: flex;
    gap: ${({ theme }) => theme.spacing.medium};
    flex-wrap: wrap;
`;

const ProjectLink = styled.a`
    display: flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.small};
    padding: 12px 24px;
    background: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.background};
    border-radius: 5px;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.3s ease;

    &:hover {
        background: ${({ theme }) => theme.colors.secondary};
        color: ${({ theme }) => theme.colors.background};
        text-shadow: none;
        transform: translateY(-2px);
        box-shadow: 0 5px 15px ${({ theme }) => theme.colors.secondary}40;
    }
`;

const ProjectNav = styled.nav`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: ${({ theme }) => theme.spacing.medium};
    border-top: 1px solid ${({ theme }) => theme.colors.primary}20;
    padding-top: 32px;

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
    }
`;

const NavCard = styled(Link)<{ $alignRight?: boolean }>`
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 16px 20px;
    border-radius: 8px;
    background: ${({ theme }) => theme.colors.cardBg};
    border: 1px solid ${({ theme }) => theme.colors.primary}25;
    text-align: ${({ $alignRight }) => ($alignRight ? 'right' : 'left')};
    align-items: ${({ $alignRight }) => ($alignRight ? 'flex-end' : 'flex-start')};
    transition: border-color 0.2s ease, transform 0.2s ease;

    &:hover {
        border-color: ${({ theme }) => theme.colors.primary};
        transform: translateY(-2px);
        text-shadow: none;
    }
`;

const NavLabel = styled.span`
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.8rem;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.primary};
`;

const NavTitle = styled.span`
    font-size: 1.1rem;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
`;

const CloseButton = styled.button`
    position: absolute;
    top: 14px;
    right: 14px;
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid ${({ theme }) => theme.colors.primary}40;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1010;

    &:hover {
        border-color: ${({ theme }) => theme.colors.primary};
    }
`;

const ModalBackdrop = styled(motion.div)`
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.85);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
    padding: 20px;
`;

const ModalContent = styled(motion.div)`
    position: relative;
    max-width: 90vw;
    max-height: 85vh;
    display: flex;
    align-items: center;
    justify-content: center;
`;

const ModalImage = styled.img`
    max-width: 100%;
    max-height: 85vh;
    display: block;
    border-radius: 10px;
`;

const ModalVideo = styled.video`
    max-width: 100%;
    max-height: 85vh;
    display: block;
    border-radius: 10px;
`;
