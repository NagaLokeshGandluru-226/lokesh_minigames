import './index.css'

const EmojiGameNavbar = props => {
  const {currentScore, topScore, isGameEnd} = props

  return (
    <nav className="nav-container">
      <div className="logo-container">
        <img
          className="nav-logo"
          src="https://res.cloudinary.com/dpwhxblgv/image/upload/v1750831146/Emoji_Game_coucxp.jpg"
          alt="emoji logo"
        />
        <h1 className="nav-heading">Emoji Game</h1>
      </div>

      {!isGameEnd && (
        <div className="score-container">
          <p className="score">Score: {currentScore}</p>
          <p className="score">Top Score: {topScore}</p>
        </div>
      )}
    </nav>
  )
}

export default EmojiGameNavbar
