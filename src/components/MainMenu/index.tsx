import { MenuDisplay } from './MenuDisplay';
import { ListDisplay } from './ListDisplay';

export function MainMenu({ isMenu, pageTitle = 'InvDB' }: { isMenu: boolean; pageTitle?: string }) {
    if (isMenu) {
        if (pageTitle === 'Home') return <h1>{pageTitle}</h1>;
        else return <MenuDisplay pageTitle={pageTitle} />;
    } else return <ListDisplay />;
}
