import React from 'react';
import styled from 'styled-components';
import { FaGithub, FaLinkedin, FaItchIo } from 'react-icons/fa';
import { Section, SectionTitle } from '../components/Section';

export const Contact: React.FC = () => (
    <Section id="contact">
        <SectionTitle>Let&apos;s Connect</SectionTitle>
        <ContactText>
            I&apos;m currently looking for new opportunities to create amazing games with a
            passionate team. If you think I&apos;d be a good fit, I&apos;d love to hear from you.
        </ContactText>
        <ContactEmail href="mailto:vincent.vanbruggen@xs4all.nl">
            vincent.vanbruggen@xs4all.nl
        </ContactEmail>
        <SocialLinks>
            <a
                href="https://github.com/VincentvBruggen"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vincent van Bruggen on GitHub"
            >
                <FaGithub />
            </a>
            <a
                href="https://www.linkedin.com/in/vincent-van-bruggen/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vincent van Bruggen on LinkedIn"
            >
                <FaLinkedin />
            </a>
            <a
                href="https://nt4p.itch.io/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vincent van Bruggen on itch.io"
            >
                <FaItchIo />
            </a>
        </SocialLinks>
    </Section>
);

const ContactText = styled.p`
    text-align: center;
    max-width: 600px;
    margin: 0 auto;
    font-size: 1.1rem;
`;

const ContactEmail = styled.a`
    display: block;
    text-align: center;
    margin-top: ${({ theme }) => theme.spacing.large};
    font-family: ${({ theme }) => theme.fonts.code};
    font-size: 1.5rem;
    font-weight: bold;
    word-break: break-word;
`;

const SocialLinks = styled.div`
    display: flex;
    justify-content: center;
    gap: 30px;
    margin-top: 20px;

    a {
        font-size: 2rem;
        color: ${({ theme }) => theme.colors.textDark};

        &:hover {
            color: ${({ theme }) => theme.colors.primary};
        }
    }
`;
