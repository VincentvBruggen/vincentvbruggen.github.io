import React from 'react';
import styled from 'styled-components';

export const Hero: React.FC = () => (
    <HeroSection id="hero">
        <HeroContent>
            <h3>Hi, my name is</h3>
            <h1>Vincent</h1>
            <h2>Creating fun and immersive gameplay from concept to launch.</h2>
            <p>
                I am a game developer that specializes in Gameplay Development. Building engaging
                experiences from concept up to reality.
            </p>
            <CTAButton href="#about">Learn More</CTAButton>
        </HeroContent>
    </HeroSection>
);

const HeroSection = styled.section`
    min-height: 80vh;
    display: flex;
    align-items: center;
    justify-content: center;
    max-width: 100%;
    margin: 4vh auto 0;
    padding: 0 24px;

    @media (max-aspect-ratio: 3/4) {
        min-height: 40vh;
    }

    @media (max-width: 600px) {
        scroll-margin-top: 1000px;
    }
`;

const HeroContent = styled.div`
    max-width: 80%;

    h3 {
        font-family: ${({ theme }) => theme.fonts.code};
        color: ${({ theme }) => theme.colors.primary};
        font-size: 1.2rem;
        font-weight: 400;
    }

    h1 {
        font-size: clamp(32px, 10vw, 60px);
        color: ${({ theme }) => theme.colors.text};
        line-height: 1.1;
        margin: 0;
        text-shadow: none;
    }

    h2 {
        font-size: clamp(24px, 6vw, 32px);
        color: ${({ theme }) => theme.colors.textDark};
        line-height: 1.1;
        text-shadow: none;
    }

    p {
        margin-top: 20px;
        max-width: 500px;
        color: ${({ theme }) => theme.colors.textDark};
    }

    @media (max-width: 600px) {
        max-width: 100%;

        h3,
        h1,
        h2,
        p {
            text-align: center;
        }

        h2 {
            margin-top: 1vh;
            margin-bottom: 2vh;
        }

        p {
            margin-top: 1vh;
        }
    }
`;

const CTAButton = styled.a`
    display: inline-block;
    margin-top: ${({ theme }) => theme.spacing.large};
    padding: 12px 24px;
    font-size: 1.2rem;
    font-weight: bold;
    color: ${({ theme }) => theme.colors.background};
    background-color: ${({ theme }) => theme.colors.primary};
    border: 2px solid ${({ theme }) => theme.colors.primary};
    border-radius: 5px;
    text-transform: uppercase;
    letter-spacing: 1px;
    transition: all 0.3s ease;

    &:hover {
        background-color: transparent;
        color: ${({ theme }) => theme.colors.primary};
        text-shadow: 0 0 10px ${({ theme }) => theme.colors.primary};
    }

    @media (max-width: 600px) {
        display: block;
        margin-left: 20vw;
        margin-right: 20vw;
        text-align: center;
    }
`;
