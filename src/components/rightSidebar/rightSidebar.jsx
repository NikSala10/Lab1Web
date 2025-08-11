import Items from "../itemsHap/items";
import itemsData from "../../data/items";
import Follow from "../followCard/follow";
import userFollow from "../../data/userFollow";
import './rigth.css'

const RightSidebar = () => {
  return (
    <div className="right">
      <div class="search-box">
          <svg viewBox="0 0 24 24" aria-hidden="true">
              <g>
                  <path d="M10.25 3.75c-3.59 0-6.5 2.91-6.5 6.5s2.91 6.5 6.5 6.5c1.795 0 3.419-.726 4.596-1.904 1.178-1.177 1.904-2.801 1.904-4.596 0-3.59-2.91-6.5-6.5-6.5zm-8.5 6.5c0-4.694 3.806-8.5 8.5-8.5s8.5 3.806 8.5 8.5c0 1.986-.682 3.815-1.824 5.262l4.781 4.781-1.414 1.414-4.781-4.781c-1.447 1.142-3.276 1.824-5.262 1.824-4.694 0-8.5-3.806-8.5-8.5z"></path>
              </g>
          </svg>
          <input type="text" placeholder="Search" />
      </div>
      <div class="subscribe-card">
          <h2>Subscribe to Premium</h2>
          <p>Subscribe to unlock new features and if <br/> eligible, receive a share of revenue.</p>
          <button class="subscribe-btn">Subscribe</button>
      </div>
      <div className="happ">
        <h3>What’s happening</h3>
        <div className="iten">
          {itemsData.map((item, index) => (
          <Items
            key={index}
            item={item.item}
            hashtag={item.hashtag}
            num={item.num}
          />
        ))}
        </div>
        <p className="show">Show more</p>
      </div>
      <div className="go">
        <h3>Who to follow</h3>
        <div className="fl">
          {userFollow.map((item, index) => (
          <Follow
            key={index}
            name={item.name}
            username={item.username}
            img={item.img}
          />
        ))}
      </div>
      </div>
      <p className="terms">Terms of Service  |  Privacy Policy   |    Cookie Policy    | <br />
      Accessibility   |   Ads info   |   More © 2025 X Corp.</p>
      <div class="icon-container">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 33 32">
            <g>
                <path d="M12.745 20.54l10.97-8.19c.539-.4 1.307-.244 1.564.38 1.349 3.288.746 7.241-1.938 9.955-2.683 2.714-6.417 3.31-9.83 1.954l-3.728 1.745c5.347 3.697 11.84 2.782 15.898-1.324 3.219-3.255 4.216-7.692 3.284-11.693l.008.009c-1.351-5.878.332-8.227 3.782-13.031L33 0l-4.54 4.59v-.014L12.743 20.544m-2.263 1.987c-3.837-3.707-3.175-9.446.1-12.755 2.42-2.449 6.388-3.448 9.852-1.979l3.72-1.737c-.67-.49-1.53-1.017-2.515-1.387-4.455-1.854-9.789-.931-13.41 2.728-3.483 3.523-4.579 8.94-2.697 13.561 1.405 3.454-.899 5.898-3.22 8.364C1.49 30.2.666 31.074 0 32l10.478-9.466" />
            </g>
        </svg>
      </div>
    </div>
  );
};

export default RightSidebar;
