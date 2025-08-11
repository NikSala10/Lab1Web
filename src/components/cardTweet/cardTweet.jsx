import TweetHeader from "../tweetHeader/tweetHeader";
import TweetText from "../tweetText/tweetText";
import './card.css'

const CardTweet = ({ name, username, imgUser, description, img, comments, shares, likes, statistics, time }) => {
  return (
    <div className="card">
      <TweetHeader name={name} userName={username} userImg={imgUser} time={time} />
      <p className="descrip">{description}</p>
      <p className="more">Show more</p>
      {img && <img className="pst" src={img} alt="" />}
      <TweetText comments={comments} shares={shares} likes={likes} statistics={statistics} />
    </div>
  );
};

export default CardTweet;
