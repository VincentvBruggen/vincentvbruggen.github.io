import React from 'react';
import styled from 'styled-components';
import { FaUnity, FaCubes } from 'react-icons/fa';
import { SiSharp } from 'react-icons/si';
import { Section, SectionTitle } from '../components/Section';

export const Philosophy: React.FC = () => (
    <Section id="philosophy">
        <SectionTitle>My Philosophy &amp; Toolkit</SectionTitle>
        <PhilosophyGrid>
            <PhilosophyCard>
                <PhilosophyIcon>
                    <FaUnity />
                </PhilosophyIcon>
                <h3>Engine Expertise</h3>
                <p>
                    I use Unity and I am learning to use Godot to bring ideas to life. Very
                    comfortable with Unity to create systems for: Gameplay, UI, and learning
                    Multiplayer and AI
                </p>
            </PhilosophyCard>
            <PhilosophyCard>
                <PhilosophyIcon>
                    <SiSharp />
                </PhilosophyIcon>
                <h3>Logic &amp; Language</h3>
                <p>
                    C# is my primary tool for building performant, and scalable game logic. I write
                    clean, maintainable code using concepts such as DRY so that my teammates can
                    easily understand and build upon my code.
                </p>
            </PhilosophyCard>
            <PhilosophyCard>
                <PhilosophyIcon>
                    <FaCubes />
                </PhilosophyIcon>
                <h3>From Concept to Creation</h3>
                <p>
                    I am comfortable working with different software, using tools like Blender for
                    prototyping and Git for version control to ensure a smooth, collaborative
                    workflow from the first commit to the final build.
                </p>
            </PhilosophyCard>
        </PhilosophyGrid>
    </Section>
);

const PhilosophyGrid = styled.div`
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: ${({ theme }) => theme.spacing.large};
`;

const PhilosophyCard = styled.div`
    background-color: ${({ theme }) => theme.colors.cardBg};
    padding: 30px;
    border-radius: 5px;
    text-align: center;
    border: 1px solid transparent;
    transition: all 0.3s ease;

    &:hover {
        transform: translateY(-5px);
        border-color: ${({ theme }) => theme.colors.primary};
    }

    h3 {
        margin: 20px 0 10px;
        color: ${({ theme }) => theme.colors.text};
        text-shadow: none;
    }

    p {
        color: ${({ theme }) => theme.colors.textDark};
        font-size: 0.9rem;
    }
`;

const PhilosophyIcon = styled.div`
    font-size: 3rem;
    color: ${({ theme }) => theme.colors.primary};
`;
