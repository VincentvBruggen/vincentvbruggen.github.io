import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import styled from 'styled-components';
import { getProjectBySlug } from '../data/projects';
import ProjectPage from './ProjectPage';

const DynamicProjectPage: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const project = slug ? getProjectBySlug(slug) : undefined;

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    useEffect(() => {
        if (project) {
            document.title = `${project.title} — Vincent van Bruggen`;
        } else {
            document.title = 'Project Not Found — Vincent van Bruggen';
        }

        return () => {
            document.title = 'Vincent van Bruggen';
        };
    }, [project]);

    if (!slug) {
        return (
            <ErrorContainer>
                <ErrorTitle>Project Not Found</ErrorTitle>
                <ErrorMessage>No project slug provided.</ErrorMessage>
                <BackButton to="/">← Back to Portfolio</BackButton>
            </ErrorContainer>
        );
    }

    if (!project) {
        return (
            <ErrorContainer>
                <ErrorTitle>Project Not Found</ErrorTitle>
                <ErrorMessage>Project with slug &ldquo;{slug}&rdquo; could not be found.</ErrorMessage>
                <BackButton to="/">← Back to Portfolio</BackButton>
            </ErrorContainer>
        );
    }

    return <ProjectPage project={project} />;
};

export default DynamicProjectPage;

const ErrorContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 70vh;
    gap: 20px;
    text-align: center;
    padding: 100px 24px 40px;
`;

const ErrorTitle = styled.h1`
    color: ${({ theme }) => theme.colors.text};
    font-size: 2rem;
`;

const ErrorMessage = styled.p`
    color: ${({ theme }) => theme.colors.textDark};
    font-size: 1.1rem;
    max-width: 600px;
`;

const BackButton = styled(Link)`
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.fonts.code};
    font-weight: bold;
    text-transform: uppercase;
    letter-spacing: 1px;
    padding: 12px 24px;
    border: 2px solid ${({ theme }) => theme.colors.primary};
    border-radius: 5px;
    transition: all 0.3s ease;

    &:hover {
        background: ${({ theme }) => theme.colors.primary};
        color: ${({ theme }) => theme.colors.background};
        text-shadow: none;
    }
`;
