import Create from '@/components/archive/Create';
import Retrieve from '@/components/archive/Retrieve';
import Refined from '@/components/publication/Refined';
import Unredacted from '@/components/publication/Unredacted';
import Admin from '@/pages/Admin';
import Archive from '@/pages/Archive';
import { AuthLayout } from '@/pages/AuthLayout';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import MainPage from '@/pages/MainPage';
import { PageLayout } from '@/pages/PageLayout';
import Publication from '@/pages/Publication';
import ReactGridExample from '@/pages/ReactGridExample';
import Report from '@/pages/Report';
import SourceFile from '@/pages/SourceFile';
import { RouteObject, createBrowserRouter } from 'react-router-dom';

const routes: RouteObject[] = [
    {
        element: <AuthLayout />,
        children: [
            {
                path: '/login',
                element: <Login />
            },
            {
                element: <PageLayout />,
                children: [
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
                                path: 'publication',
                                element: <Publication />,
                                children: [
                                    {
                                        path: 'unredacted',
                                        element: <Unredacted />
                                    },
                                    {
                                        path: 'refined',
                                        element: <Refined />
                                    }
                                ]
                            },
                            {
                                path: 'archive',
                                element: <Archive />,
                                children: [
                                    {
                                        path: 'create',
                                        element: <Create />
                                    },
                                    {
                                        path: 'retrieve',
                                        element: <Retrieve />
                                    }
                                ]
                            },
                            {
                                path: '/admin',
                                element: <Admin />
                            }
                        ]
                    }
                ]
            },
            {
                path: '/reactgridex',
                element: <ReactGridExample />
            }
        ]
    }
];
const router = createBrowserRouter(routes, {
    basename: '/invdb-ui'
});

export default router;
