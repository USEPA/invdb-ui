import { Link } from 'react-router-dom';

export default function Home() {
    return (
        <>
            <h1>InvDB Home Page</h1>
            <p>
                Welcome to the GHG Inventory Data Application. Select from the applications options
                below:
            </p>
            <br />
            <h3>InvDB Tools</h3>
            <ul className="inputList" id="myUL">
                <li>
                    <Link to="/sourceFile">Inventory Source File Upload and ETL Page </Link>
                </li>
            </ul>
        </>
    );
}
