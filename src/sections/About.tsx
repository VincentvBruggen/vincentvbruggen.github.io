import React from 'react';
import styled from 'styled-components';
import { Section, SectionTitle } from '../components/Section';
import profilePic from '../assets/images/profile.jpg';
import otherPic from '../assets/images/prayingProfile.jpg';

export const About: React.FC = () => (
    <Section id="about">
        <SectionTitle>About Me</SectionTitle>
        <AboutContainer>
            <AboutText>
                <p>
                    Hello! I am Vincent, a developer with a love for creating fun mechanics,
                    interesting systems and entertaining experiences. My journey began with a
                    curiosity for how games are made, starting off with simple games using basic web
                    development and a Unity tutorial. Doing this I discovered my passion for game
                    development and the joy of bringing ideas to life through code.
                </p>
                <br />
                <p>
                    I believe the best games are built by collaborative teams where good
                    communication is key. I thrive in environments where I can both contribute my
                    technical skills and learn from other creative minds. My goal is to join a team
                    that focuses on creating fun and entertaining gameplay experiences, where I can
                    continue to grow as a developer and in future create my own games.
                </p>
                <ul>
                    <li>
                        <span role="img" aria-label="brain">
                            🧠
                        </span>{' '}
                        Problem solving
                    </li>
                    <li>
                        <span role="img" aria-label="people">
                            👥
                        </span>{' '}
                        Collaborative
                    </li>
                    <li>
                        <span role="img" aria-label="speech">
                            💬
                        </span>{' '}
                        Communicative
                    </li>
                </ul>
            </AboutText>
            <AboutImageContainer>
                <img className="main" src={profilePic} alt="Vincent van Bruggen" />
                <img className="hover" src={otherPic} alt="Vincent van Bruggen alternate" />
            </AboutImageContainer>
        </AboutContainer>
    </Section>
);

const AboutContainer = styled.div`
    display: grid;
    grid-template-columns: 3fr 2fr;
    gap: 50px;
    align-items: flex-start;

    @media (max-width: 900px) {
        grid-template-columns: 1fr;
        gap: 30px;
    }
`;

const AboutText = styled.div`
    p {
        line-height: 1.6;
    }

    ul {
        margin-top: 20px;
        list-style: none;
        display: grid;
        grid-template-columns: repeat(2, minmax(140px, 200px));
        gap: 10px;

        li {
            font-family: ${({ theme }) => theme.fonts.code};

            span {
                color: ${({ theme }) => theme.colors.primary};
                margin-right: 10px;
            }
        }
    }
`;

const AboutImageContainer = styled.div`
    position: relative;
    max-width: 300px;
    aspect-ratio: 2/3;
    width: 100%;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 10px;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 2;
        transition: opacity 1s ease;
    }

    img.main {
        opacity: 1;
    }

    img.hover {
        opacity: 0;
    }

    &:hover img.main {
        opacity: 0;
    }

    &:hover img.hover {
        opacity: 1;
    }

    &::after {
        content: '';
        display: block;
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 10px;
        border: 2px solid ${({ theme }) => theme.colors.primary};
        top: 15px;
        left: 15px;
        z-index: 1;
        transition: all 0.3s ease-in-out;
    }

    &:hover::after {
        top: 10px;
        left: 10px;
    }

    @media (max-width: 768px) {
        margin: 50px auto 0;
    }
`;
