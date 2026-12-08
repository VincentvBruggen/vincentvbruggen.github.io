import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { ProjectCard } from '../components/ProjectCard';
import { Section, SectionTitle } from '../components/Section';
import { projects } from '../data/projects';

export const Projects: React.FC = () => {
    const [selectedTech, setSelectedTech] = useState<string>('All');

    const filterTags = useMemo(() => {
        const seen = new Set<string>();
        projects.forEach((project) => {
            project.tech.forEach((tag) => seen.add(tag));
        });
        return ['All', ...Array.from(seen)];
    }, []);

    const filteredProjects = useMemo(() => {
        if (selectedTech === 'All') return projects;
        return projects.filter((project) => project.tech.includes(selectedTech));
    }, [selectedTech]);

    return (
        <Section id="projects">
            <SectionTitle>My Work</SectionTitle>
            <FilterBar role="group" aria-label="Filter projects by technology">
                {filterTags.map((tag) => (
                    <FilterButton
                        key={tag}
                        type="button"
                        $active={selectedTech === tag}
                        onClick={() => setSelectedTech((prev) => (prev === tag && tag !== 'All' ? 'All' : tag))}
                    >
                        {tag}
                    </FilterButton>
                ))}
            </FilterBar>
            <ProjectsGrid>
                {filteredProjects.map((project) => (
                    <ProjectCard key={project.slug} {...project} />
                ))}
            </ProjectsGrid>
        </Section>
    );
};

const FilterBar = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.small};
    margin-bottom: ${({ theme }) => theme.spacing.large};
`;

const FilterButton = styled.button<{ $active: boolean }>`
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 0.82rem;
    padding: 6px 14px;
    border-radius: 999px;
    cursor: pointer;
    transition: all 0.2s ease;
    border: 1px solid
        ${({ theme, $active }) => ($active ? theme.colors.primary : theme.colors.primary + '35')};
    background: ${({ theme, $active }) =>
        $active ? theme.colors.primary : theme.colors.cardBg};
    color: ${({ theme, $active }) =>
        $active ? theme.colors.background : theme.colors.textDark};
    font-weight: ${({ $active }) => ($active ? 'bold' : 'normal')};

    &:hover {
        border-color: ${({ theme }) => theme.colors.primary};
        color: ${({ theme, $active }) =>
            $active ? theme.colors.background : theme.colors.primary};
    }
`;

const ProjectsGrid = styled.div`
    display: grid;
    min-width: 0;
    min-height: 0;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: ${({ theme }) => theme.spacing.large};

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
        gap: ${({ theme }) => theme.spacing.medium};
    }
`;
