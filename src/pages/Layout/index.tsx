import { Outlet } from 'react-router-dom';
import Header from '@/components/Header';
import { Container } from '@mui/material';

export default function Layout() {
    return (
        <Container>
            <Header />
            <Outlet />
        </Container>
    );
}
