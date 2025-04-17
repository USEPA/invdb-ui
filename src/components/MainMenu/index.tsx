import { MenuDisplay } from './MenuDisplay';
import { ListDisplay } from './ListDisplay';
import { useAuth } from '@/context/AuthContext';

export function MainMenu({ isMenu, pageTitle = 'InvDB' }: { isMenu: boolean; pageTitle?: string }) {
    const { user } = useAuth();
    let isAdmin = false;
    if (user && user.specialRoles) {
        isAdmin = user.specialRoles.includes('admin');
    }
    if (isMenu) {
        if (pageTitle === 'Home') return <h1>{pageTitle}</h1>;
        else return <MenuDisplay pageTitle={pageTitle} isAdmin={isAdmin} />;
    } else return <ListDisplay isAdmin={isAdmin} />;
}
