import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import type { ProjectStatus, ProjectSummary } from '../data/projects';
import { isVideoFile } from '../utils/media';

export type ProjectCardProps = ProjectSummary;

export const ProjectCard: React.FC<ProjectCardProps> = ({
    slug,
    title,
    description,
    image,
    tech,
    status,
    githubUrl,
    liveUrl,
    imageClassName,
}) => {
    return (
        <Card>
            <CardLink to={`/projects/${slug}`}>
                <ImageWrapper>
                    {image ? (
                        isVideoFile(image) ? (
                            <video src={image} autoPlay loop muted playsInline />
                        ) : (
                            <img
                                src={image || '/assets/images/project1.png'}
                                alt={title}
                                className={imageClassName}
                                loading="lazy"
                            />
                        )
                    ) : (
                        <Placeholder>{title}</Placeholder>
                    )}
                    {status && <StatusBadge $status={status}>{status}</StatusBadge>}
                </ImageWrapper>
                <Body>
                    <Title>{title}</Title>
                    <Description>{description}</Description>
                    <TechList>
                        {tech.map((t) => (
                            <TechItem key={t}>{t}</TechItem>
                        ))}
                    </TechList>
                </Body>
            </CardLink>
            {(githubUrl || liveUrl) && (
                <Links>
                    {githubUrl && (
                        <a
                            href={githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${title} source code on GitHub`}
                        >
                            <FaGithub />
                        </a>
                    )}
                    {liveUrl && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Play or view ${title} live`}
                        >
                            <FaExternalLinkAlt />
                        </a>
                    )}
                </Links>
            )}
        </Card>
    );
};

const Card = styled(motion.div)`
    background: ${({ theme }) => theme.colors.cardBg};
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 10px 30px -15px rgba(0, 0, 0, 0.7);
    border: 1px solid transparent;
    display: flex;
    flex-direction: column;
    transition: transform 0.3s ease, border-color 0.3s ease;
    height: 100%;

    &:hover {
        transform: translateY(-5px);
        border-color: ${({ theme }) => theme.colors.primary}50;
    }
`;

const CardLink = styled(Link)`
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    color: inherit;

    &:hover {
        color: inherit;
        text-shadow: none;
    }
`;

const Placeholder = styled.div`
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: ${({ theme }) => theme.colors.secondary}20;
    color: ${({ theme }) => theme.colors.text};
    font-size: 2rem;
    font-weight: bold;
    border-radius: 12px;
`;

const ImageWrapper = styled.div`
    width: 100%;
    padding-top: 56.25%;
    position: relative;

    img,
    video {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
`;

const StatusBadge = styled.span<{ $status: ProjectStatus }>`
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 2;
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.7rem;
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 0.6px;
    padding: 4px 9px;
    border-radius: 999px;
    backdrop-filter: blur(6px);
    background: ${({ theme }) => theme.colors.background}cc;
    color: ${({ theme, $status }) =>
        $status === 'Completed'
            ? theme.colors.primary
            : $status === 'Prototype'
              ? theme.colors.secondary
              : theme.colors.text};
    border: 1px solid
        ${({ theme, $status }) =>
            $status === 'Completed'
                ? theme.colors.primary + '60'
                : $status === 'Prototype'
                  ? theme.colors.secondary + '60'
                  : theme.colors.textDark + '50'};
`;

const Body = styled.div`
    padding: ${({ theme }) => theme.spacing.medium};
    padding-bottom: 0;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
`;

const Title = styled.h3`
    font-size: 1.5rem;
    margin-bottom: ${({ theme }) => theme.spacing.small};
    color: ${({ theme }) => theme.colors.primary};
    text-shadow: none;
`;

const Description = styled.p`
    font-size: 1rem;
    color: ${({ theme }) => theme.colors.textDark};
    margin-bottom: ${({ theme }) => theme.spacing.medium};
    flex-grow: 1;
`;

const TechList = styled.ul`
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    gap: ${({ theme }) => theme.spacing.small};
    margin-bottom: ${({ theme }) => theme.spacing.medium};
`;

const TechItem = styled.li`
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.8rem;
    background: ${({ theme }) => theme.colors.primary}20;
    color: ${({ theme }) => theme.colors.primary};
    padding: 3px 8px;
    border-radius: 5px;
`;

const Links = styled.div`
    display: flex;
    gap: ${({ theme }) => theme.spacing.medium};
    padding: 0 ${({ theme }) => theme.spacing.medium} ${({ theme }) => theme.spacing.medium};
    margin-top: auto;

    a {
        color: ${({ theme }) => theme.colors.text};
        font-size: 1.4rem;
        &:hover {
            color: ${({ theme }) => theme.colors.secondary};
        }
    }
`;
