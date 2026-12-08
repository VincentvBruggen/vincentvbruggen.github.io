import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { FaArrowLeft, FaBars, FaTimes } from 'react-icons/fa';
import profilePic from '../assets/images/profile.jpg';

export const Header: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const isProjectRoute = location.pathname.startsWith('/projects');

    const closeMenu = () => setMenuOpen(false);

    return (
        <HeaderBar>
            {isProjectRoute ? (
                <BackToPortfolio to="/" onClick={closeMenu}>
                    <FaArrowLeft /> Back to Portfolio
                </BackToPortfolio>
            ) : (
                <HomeButton href="#hero" aria-label="Scroll to top">
                    <img src={profilePic} alt="Vincent van Bruggen" />
                </HomeButton>
            )}

            <MobileMenuButton
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
            >
                {menuOpen ? <FaTimes /> : <FaBars />}
            </MobileMenuButton>

            <Nav $open={menuOpen}>
                {isProjectRoute ? (
                    <>
                        <Link to="/#projects" onClick={closeMenu}>
                            All Projects
                        </Link>
                        <Link to="/#about" onClick={closeMenu}>
                            About
                        </Link>
                        <Link to="/#contact" onClick={closeMenu}>
                            Contact
                        </Link>
                    </>
                ) : (
                    <>
                        <a href="#about" onClick={closeMenu}>
                            About
                        </a>
                        <a href="#projects" onClick={closeMenu}>
                            My Work
                        </a>
                        <a href="#philosophy" onClick={closeMenu}>
                            Philosophy
                        </a>
                        <a href="#contact" onClick={closeMenu}>
                            Contact
                        </a>
                    </>
                )}
            </Nav>
        </HeaderBar>
    );
};

const HeaderBar = styled.header`
    position: fixed;
    height: 60px;
    width: 100%;
    top: 0;
    left: 0;
    padding: ${({ theme }) => theme.spacing.small} 24px;
    background: ${({ theme }) => theme.colors.background}99;
    backdrop-filter: blur(10px);
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid ${({ theme }) => theme.colors.primary}20;
`;

const BackToPortfolio = styled(Link)`
    display: inline-flex;
    align-items: center;
    gap: ${({ theme }) => theme.spacing.small};
    color: ${({ theme }) => theme.colors.primary};
    font-family: ${({ theme }) => theme.fonts.code};
    font-weight: bold;
    font-size: 0.95rem;
    text-transform: uppercase;
    letter-spacing: 1px;
    white-space: nowrap;
    transition: all 0.3s ease;

    &:hover {
        color: ${({ theme }) => theme.colors.secondary};
        text-shadow: 0 0 10px ${({ theme }) => theme.colors.secondary};
    }
`;

const HomeButton = styled.a`
    display: flex;
    align-items: center;
    justify-content: center;
    height: 44px;
    width: 44px;
    border-radius: 50%;
    overflow: hidden;
    flex-shrink: 0;
    cursor: pointer;

    img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 50%;
        border: 2px solid ${({ theme }) => theme.colors.primary};
        transition: border-color 0.2s;
    }

    &:hover img {
        border-color: ${({ theme }) => theme.colors.secondary};
    }

    @media (max-width: 600px) {
        height: 40px;
        width: 40px;
    }
`;

const MobileMenuButton = styled.button`
    display: none;
    background: none;
    border: none;
    font-size: 1.75rem;
    color: ${({ theme }) => theme.colors.textDark};
    cursor: pointer;
    z-index: 200;

    @media (max-width: 600px) {
        display: flex;
        align-items: center;
        justify-content: center;
    }
`;

const Nav = styled.nav<{ $open?: boolean }>`
    display: flex;
    justify-content: center;
    gap: ${({ theme }) => theme.spacing.medium};
    margin: 0 auto;
    transition: max-height 0.3s ease, opacity 0.3s ease;

    @media (max-width: 600px) {
        position: absolute;
        top: 60px;
        left: 0;
        right: 0;
        background: ${({ theme }) => theme.colors.background}ee;
        flex-direction: column;
        align-items: center;
        padding: ${({ $open }) => ($open ? '12px 0' : '0')};
        gap: ${({ theme }) => theme.spacing.small};
        max-height: ${({ $open }) => ($open ? '300px' : '0')};
        opacity: ${({ $open }) => ($open ? '1' : '0')};
        overflow: hidden;
        pointer-events: ${({ $open }) => ($open ? 'auto' : 'none')};
        border-bottom: 1px solid ${({ theme }) => theme.colors.primary};
        z-index: 150;
    }

    a {
        font-family: ${({ theme }) => theme.fonts.code};
        color: ${({ theme }) => theme.colors.textDark};
        font-size: 1rem;
        font-weight: bold;
        text-transform: uppercase;
        letter-spacing: 1px;
        padding: 8px 16px;
        border-radius: 5px;
        transition: all 0.3s ease;

        &:hover {
            color: ${({ theme }) => theme.colors.background};
            background-color: ${({ theme }) => theme.colors.primary};
            text-shadow: none;
        }

        @media (max-width: 600px) {
            font-size: 0.85rem;
        }
    }
`;
