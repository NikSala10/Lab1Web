import ButtonLeft from "../buttonLeft/buttonLeft";
import icons from "../../data/icons.jsx";
import './left.css'

const LeftSidebar = () => {
    return (
        <>
        <div className="left">
            <svg id="logo" viewBox="0 0 24 24" aria-hidden="true" className="r-4qtqp9 r-yyyyoo r-dnmrzs r-bnwqim r-lrvibr r-m6rgpd r-lrsllp r-1nao33i r-16y2uox r-8kz0gk"><g><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"></path></g></svg>
            <div>
            {icons.map((iconObj) => (
                <ButtonLeft key={iconObj.title} title={iconObj.title} icon={iconObj.icon} />
            ))}
            </div>
            <button>Post</button>
            <div class="profile">
                <p className="circule">N</p>
                <div>
                    <p>Nikol Salamanca C...</p>
                    <p className="arroba">@chantreNik</p>

                </div>
                <svg viewBox="0 0 24 24" aria-hidden="true" class="r-4qtqp9 r-yyyyoo r-dnmrzs r-bnwqim r-lrvibr r-m6rgpd r-1xvli5t r-1hdv0qi"><g><path d="M3 12c0-1.1.9-2 2-2s2 .9 2 2-.9 2-2 2-2-.9-2-2zm9 2c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm7 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z"></path></g></svg>
            </div>
        </div>
        </>
    );
}

export default LeftSidebar;