import { useCallback, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import type { Engine, ISourceOptions } from 'tsparticles-engine';

import { theme } from './styles/theme';
import { GlobalStyle } from './styles/GlobalStyle';
import { Header } from './components/Header';
import DynamicProjectPage from './components/DynamicProjectPage';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Philosophy } from './sections/Philosophy';
import { Contact } from './sections/Contact';
import { Analytics } from '@vercel/analytics/react';

const particleOptions: ISourceOptions = {
    fullScreen: { enable: true, zIndex: 0 },
    fpsLimit: 60,
    particles: {
        number: {
            value: 35,
            density: { enable: true, area: 900 },
        },
        color: { value: ['#00f7ff', '#ff00c1'] },
        opacity: {
            value: 0.25,
        },
        size: {
            value: { min: 1, max: 2.5 },
        },
        links: {
            enable: true,
            distance: 140,
            color: '#00f7ff',
            opacity: 0.12,
            width: 1,
        },
        move: {
            enable: true,
            speed: 0.6,
            direction: 'none',
            outModes: { default: 'out' },
        },
    },
    interactivity: {
        events: {
            onHover: { enable: true, mode: 'grab' },
        },
        modes: {
            grab: {
                distance: 140,
                links: { opacity: 0.3 },
            },
        },
    },
    detectRetina: true,
};

function ScrollToHash() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!hash) return;
        const targetId = hash.replace('#', '');
        const element = document.getElementById(targetId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }, [pathname, hash]);

    return null;
}

export default function App() {
    const particlesInit = useCallback(async (engine: Engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <ThemeProvider theme={theme}>
            <GlobalStyle />
            <BrowserRouter>
                <ScrollToHash />
                <Particles id="tsparticles" init={particlesInit} options={particleOptions} />
                <Header />

                <ContentLayer>
                    <Routes>
                        <Route
                            path="/"
                            element={
                                <MainContent>
                                    <Hero />
                                    <About />
                                    <Projects />
                                    <Philosophy />
                                    <Contact />
                                </MainContent>
                            }
                        />
                        <Route path="/projects/:slug" element={<DynamicProjectPage />} />
                    </Routes>
                </ContentLayer>
            </BrowserRouter>
        <Analytics />
        </ThemeProvider>
    );
}

const ContentLayer = styled.div`
    position: relative;
    z-index: 1;
`;

const MainContent = styled.main`
    display: flex;
    max-width: 100%;
    flex-direction: column;
    align-items: center;
    gap: 120px;
    padding: 1vh 24px 120px 24px;

    @media (max-width: 600px) {
        gap: 40px;
        padding: 80px 8px 60px 8px;
    }
`;
