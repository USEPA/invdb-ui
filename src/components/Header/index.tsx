import epaLogo from '@/assets/images/epa_logo.gif';
import { useAuth } from '@/context/AuthContext';
export default function Header() {
    const { user, logout } = useAuth();
    return (
        <>
            <div className="logoBox">
                <img src={epaLogo} alt="US Environmental Protection Agency logo" />
                <h3 className="scndLogo"> GHG Inventory Data Application </h3>
            </div>
            <div id="tabbar">
                <div>
                    <ul id="subtabs">
                        <li id="not">&nbsp;</li>
                    </ul>
                    <div id="welcome" style={{ textAlign: 'right' }}>
                        Hello,{' '}
                        <i>
                            {user?.firstName} {user?.lastName}
                        </i>{' '}
                        {/* <a href="/invDB/myprofile/profile.do">My Profile</a> */}
                        <b>|</b>{' '}
                        <a href="" onClick={logout}>
                            Logout
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
}
