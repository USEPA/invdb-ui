import Header from '@/components/Header';
import { Container } from '@mui/material';
import { Outlet } from 'react-router-dom';

export const PageLayout = () => {
    return (
        <Container>
            <Header />
            <Outlet />
        </Container>
    );
};
