import Happening from "../happening/happening";
import CardTweet from "../cardTweet/cardTweet";
import tweets from "../../data/tweets";
import './main.css'

const MainFeed = () => {
  return (
    <div className="main">
      <Happening />
      {tweets.map((item, index) => (
        <CardTweet
          key={index}
          name={item.name}
          username={item.username}
          imgUser={item.imgUser}
          description={item.description}
          img={item.img}
          comments={item.comments}
          shares={item.shares}
          likes={item.likes}
          statistics={item.statistics}
          time={item.time}
        />
      ))}
    </div>
  );
};

export default MainFeed;
