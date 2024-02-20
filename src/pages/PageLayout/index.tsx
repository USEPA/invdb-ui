import Header from '@/components/Header';
import { useAuth } from '@/context/AuthContext';
import { Container } from '@mui/material';
import { Outlet, useNavigate } from 'react-router-dom';

export const PageLayout = () => {
    const navigate = useNavigate();
    const { token, isTokenExpired } = useAuth();
    if (token && isTokenExpired(token.expires_at)) {
        return navigate('/login');
    }
    return (
        <Container>
            <Header />
            <Outlet />
        </Container>
    );
};
