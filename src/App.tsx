import { RouterProvider } from 'react-router-dom';
import router from '@/routes';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import Container from '@mui/material/Container';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false, // do not refresh data in the background on windo focu
            retry: false
        }
    }
});

export default function App() {
    return (
        <Container>
            <Header />
            <QueryClientProvider client={queryClient}>
                <RouterProvider router={router} />
                <ReactQueryDevtools initialIsOpen={false} />
            </QueryClientProvider>
            <Footer />
        </Container>
    );
}
