import './index.css'

const EmojiGameWinOrLose = props => {
  const {currentScore, topScore, isWon, resetGame} = props

  const onClickPlayAgain = () => {
    resetGame(Math.max(currentScore, topScore))
  }

  return (
    <div className="win-or-lose-card">
      <img
        className="win-or-lose-img"
        src={
          isWon
            ? 'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750831350/Emoji_won_ear7tk.jpg'
            : 'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750831406/Emoji_lose_grydcw.jpg'
        }
        alt={isWon ? 'won' : 'lose'}
      />
      <div className="win-or-lose-card-body">
        <h1 className="win-or-lose-heading">
          {isWon ? 'You Won' : 'You Lose'}
        </h1>
        <p className="best-score-heading">{isWon ? 'Best Score' : 'Score'}</p>
        <p className="game-score">{`${currentScore}/12`}</p>
        <button
          type="button"
          className="play-again-button"
          onClick={onClickPlayAgain}
        >
          Play Again
        </button>
      </div>
    </div>
  )
}

export default EmojiGameWinOrLose
