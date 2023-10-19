import YearUsecase from '@/components/yearAndUsecase/YearUsecase';
import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            <h1>Home</h1>
            <YearUsecase>
                <>
                    <p>
                        Welcome to the GHG Inventory Data Application. Select from the Main Menu
                        below. <br />
                        <br />
                        Note, the Year & Use Case box to the left will always show which year and
                        use case you are currently viewing and/or working in. You can change year
                        and/or use case by clicking the "Change" link.
                    </p>
                </>
            </YearUsecase>
            <h3>InvDB Tools</h3>
            <ul className="inputList" id="myUL">
                <li>
                    <Link to="/sourceFile">Inventory Source File Upload and ETL Page </Link>
                </li>
            </ul>
        </>
    );
}
