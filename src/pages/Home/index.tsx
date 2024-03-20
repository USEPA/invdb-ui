import { MainMenu } from '@/components/MainMenu';
import { useEffect } from 'react';

export default function Home() {
    useEffect(() => {
        document.title = 'InvDB Home';
    });
    return (
        <>
            <MainMenu isMenu={false} />
        </>
    );
}
