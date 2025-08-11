import './button.css'
const ButtonLeft = ({title, icon}) => {
    return (
        <>
        <div className="buttonLeft">
            {icon}
            <h3>{title}</h3>
        </div>
        </>
    );
    
}

export default ButtonLeft;