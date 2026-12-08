import React from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';

const SectionWrapper = styled(motion.section)`
    max-width: 1000px;
    width: 100%;
    margin: 0 auto;
    padding: 100px 20px;
    min-height: 60vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
`;

export const SectionTitle = styled.h2`
    font-size: 2.5rem;
    text-align: center;
    margin-bottom: ${({ theme }) => theme.spacing.large};
    position: relative;

    &::after {
        content: '';
        position: absolute;
        bottom: -10px;
        left: 50%;
        transform: translateX(-50%);
        width: 60px;
        height: 4px;
        background: ${({ theme }) => theme.colors.secondary};
        box-shadow: 0 0 8px ${({ theme }) => theme.colors.secondary};
    }
`;

function useIsMobile() {
    const [isMobile, setIsMobile] = React.useState(() => window.innerWidth <= 600);
    React.useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 600);
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);
    return isMobile;
}

interface SectionProps {
    id: string;
    children: React.ReactNode;
}

export const Section: React.FC<SectionProps> = ({ id, children }) => {
    const isMobile = useIsMobile();

    const viewportAmount =
        id === 'projects'
            ? 0.1
            : isMobile
              ? 0.2
              : 0.3;

    return (
        <SectionWrapper
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: viewportAmount }}
            transition={{ duration: 0.6 }}
        >
            {children}
        </SectionWrapper>
    );
};
