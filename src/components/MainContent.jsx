import barcelona from '../assets/barcelona.jpg'
import chengdu from '../assets/chengdu.jpg'
import milan from '../assets/milan.jpg'
import './MainContent.css'

export default function MainContent() {
  return (
    <>
      <main className="container">
        <section id='intro'>
          <h1 className="text-center">ellazi</h1>
          <h3 className="text-center">My cities</h3>
        </section>

        <div className="card-container">
          <div className="card">
            <img src={barcelona} alt="barcelona" className='card-img' />
            <div>
              <h3>Barcelona</h3>
              <p>City of sun and sea</p>
            </div>
          </div>

          <div className="card">
            <div>
              <h3>Chengdu</h3>
              <p>City of pandas, spice and history</p>
            </div>
            <img src={chengdu} alt="chengdu" className='card-img-flipped' />
          </div>

          <div className="card">
            <img src={milan} alt="milan" className='card-img' />
            <div>
              <h3>Milan</h3>
              <p>City of aperitivo</p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}
