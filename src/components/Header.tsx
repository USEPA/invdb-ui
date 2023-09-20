export default function Header() {
    return (
        <header>
            <div className="site-name-and-slogan">
                <h1 className="site-name">
                    <a href="http://www.epa.gov/" title="Go to the EPA home page" rel="home">
                        <span>US EPA</span>
                    </a>
                </h1>
                <div className="site-slogan">United States Environmental Protection Agency</div>
            </div>
            <div id="tabbar">
                <div>
                    <ul id="subtabs">
                        <li id="not">&nbsp;</li>
                    </ul>
                    <div id="welcome">
                        Hello, |&nbsp; <a href="/invDB/myprofile/profile.do">My Profile</a>
                    </div>
                </div>
            </div>
        </header>
    );
}
