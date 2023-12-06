import Home from '@/pages/Home';
import { createBrowserRouter } from 'react-router-dom';
import DataFile from '@/pages/DataFile';
import MainPage from '@/pages/MainPage';
import NotImplemented from '@/pages/NotImplemented';

const router = createBrowserRouter([
    {
        path: '/invdb-ui/',
        element: <MainPage />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: 'dataFile',
                element: <DataFile />
            },
            {
                path: 'notImplemented',
                element: <NotImplemented />
            }
        ]
    }
]);

export default router;
