import profileImg from '../assets/profile.jpg'
import './Banner.css'

export default function Banner() {
  return (
    <div className='hero'>
      <img src={profileImg} alt="profile picture" />
    </div>
  )
}
