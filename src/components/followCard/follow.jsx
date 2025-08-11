import './follow.css'

const Follow = ({name, username, img}) => {
    return (
        <>
        <div className="foll">
            <img src={img} alt="User" />
            <div className="txt">
                <h4>{name}</h4>
                <p>{username}</p>
            </div>
            <button>Follow</button>
        </div>
        </>
    );
    
}

export default Follow;