import Home from '@/pages/Home';
import { RouteObject, createBrowserRouter } from 'react-router-dom';
import DataFile from '@/pages/DataFile';
import MainPage from '@/pages/MainPage';
import NotImplemented from '@/pages/NotImplemented';

const routes: RouteObject[] = [
    {
        path: '/',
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
];
const router = createBrowserRouter(routes, {
    basename: '/invdb-ui'
});

export default router;
