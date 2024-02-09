import Paper from '@mui/material/Paper';
import './styles.scss';
import epaLogo from '@/assets/images/epa_logo.gif';
import LoginForm from '@/components/LoginForm';

export default function Login() {
    return (
        <div className="bkgrnd">
            {/* <Helmet> throwing UNSAFE_componentWillMount warning in console
                <title>e-GGRT Login</title>
            </Helmet> */}
            <Paper className="mainBox">
                <div>
                    <div className="logoBox">
                        <img src={epaLogo} alt="US Environmental Protection Agency logo" />
                        <h3 className="scndLogo"> GHG Inventory Data Application </h3>
                    </div>
                    <h1 className={'fnt-pt ttl'}>Welcome to EPA's Inventory Data Application</h1>
                </div>
                <div className="loginBox">
                    <LoginForm />
                </div>
            </Paper>
        </div>
    );
}
