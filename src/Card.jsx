// import profilePic from './assets/profile.png'
import profileImg from './assets/profile.png'
function Card(){
    return(
        <div className="card">
            <img className='card-image' src={profileImg} alt="Image" ></img>
            <h2 className='card-title'>Sohel Sikder</h2>
            <p className='card-content'>Would you like me to show how to use this feature in a Blade view for example, a "Login As" button beside each user</p>

        </div>
    );
}
export default Card