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
import Report from '@/pages/Report';
import OnlineReport from '@/pages/OnlineReport';
import SourceFile from '@/pages/SourceFile';
import QcDiffReport from '@/pages/QualityControl';
import { RouteObject, createBrowserRouter } from 'react-router-dom';
import QcAnalyticsTool from '@/pages/QcAnalyticsTool';
import QcAnalyticsViewer from '@/pages/QcAnalyticsViewer';
import Testfile from '@/pages/Testfile';
import Dashboard from '@/pages/Dashboard';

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
                                path: 'onlineReport',
                                element: <OnlineReport />
                            },
                            {
                                path: 'qcDiffReport',
                                element: <QcDiffReport />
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
                                path: '/qcAnalytics/tool',
                                element: <QcAnalyticsTool />
                            },
                            {
                                path: '/qcAnalytics/viewer',
                                element: <QcAnalyticsViewer />
                            },
                            {
                                path: '/admin',
                                element: <Admin />
                            },
                            {
                                path: '/qcAnalytics/listitems',
                                element: <Testfile />
                            },
                            {
                                path: '/dashboard/overview',
                                element: <Dashboard />
                            }
                        ]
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
