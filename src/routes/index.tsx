import Home from '@/pages/Home';
import Layout from '@/pages/Layout';
import Login from '@/pages/Login';
import MainPage from '@/pages/MainPage';
import NotImplemented from '@/pages/NotImplemented';
import Report from '@/pages/Report';
import SourceFile from '@/pages/SourceFile';
import { RouteObject, createBrowserRouter } from 'react-router-dom';

const routes: RouteObject[] = [
    {
        path: '/login',
        element: <Login />
    },
    {
        element: <Layout />,
        children: [
            {
                path: '/',
                element: <MainPage />,
                children: [
                    {
                        path: 'home',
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
        ]
    }
];
const router = createBrowserRouter(routes, {
    basename: '/invdb-ui'
});

export default router;
