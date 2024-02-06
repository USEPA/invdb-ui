import Home from '@/pages/Home';
import { RouteObject, createBrowserRouter } from 'react-router-dom';
import SourceFile from '@/pages/SourceFile';
import MainPage from '@/pages/MainPage';
import NotImplemented from '@/pages/NotImplemented';
import Report from '@/pages/Report';
import Login from '@/pages/Login';

const routes: RouteObject[] = [
    {
        path: '/login',
        element: <Login />
    },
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
                element: <SourceFile />
            },
            {
                path: 'report',
                element: <Report />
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
