import epaLogo from '@/assets/images/epa_logo.gif';
import LoginForm from '@/components/LoginForm';
import { LocalStorage } from '@/models/LocalStorage';
import Paper from '@mui/material/Paper';
import { useEffect } from 'react';
import './styles.scss';

export default function Login() {
    useEffect(() => {
        LocalStorage.removeToken();
        LocalStorage.removeUser();
        document.title = 'InvDB Login';
    });
    return (
        <div className="bkgrnd">
            {/* <Helmet> throwing UNSAFE_componentWillMount warning in console
                <title>e-GGRT Login</title>
            </Helmet> */}
            <Paper className="mainBox">
                <div>
                    <div className="logoBox">
                        <img src={epaLogo} alt="US Environmental Protection Agency logo" />
                        <h3 className="scndLogo"> inventory database and analysis application </h3>
                    </div>
                    <h1 className={'fnt-pt ttl'}>
                        Welcome to EPA's inventory database and analysis application
                    </h1>
                </div>
                <div className="loginBox">
                    <LoginForm />
                </div>
            </Paper>
        </div>
    );
}
