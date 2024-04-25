import AuthTimer from '@/components/AuthTimer';
import Header from '@/components/Header';
import { useAuth } from '@/context/AuthContext';
import CircularProgress from '@mui/material/CircularProgress';
import Container from '@mui/material/Container';
import { Navigate, Outlet } from 'react-router-dom';

export const PageLayout = () => {
    const { token, isTokenExpired, loading } = useAuth();
    if (loading) {
        return <CircularProgress />;
    }
    if (!token || (token && isTokenExpired(token.expires_at))) {
        return <Navigate to="/login" />;
    }
    return (
        <>
            <Container>
                <Header />
                <Outlet />
            </Container>
            <AuthTimer />
        </>
    );
};
