import Home from '@/pages/Home';
import SourceFile from '@/pages/SourceFile';
import { createBrowserRouter } from 'react-router-dom';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/sourceFile',
        element: <SourceFile />
    }
]);

export default router;
