import './index.css'
import choicesList from '../../resources/choicesList'

const RockPaperScissorResultView = props => {
  const {score, result, userChoice, gameChoice} = props
  const {onClickPlayAgain} = props

  const userChoiceObj = choicesList.find(choice => choice.id === userChoice)
  const gameChoiceObj = choicesList.find(choice => choice.id === gameChoice)

  console.log(userChoiceObj)

  let gameStatusImage = ''
  let gameStatusEmoji = ''

  let gameStatusImageAlt = ''
  let gameStatusEmojiAlt = ''

  if (result === 'WON') {
    gameStatusImage =
      'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750838133/Group_7600_wtj5um.jpg'

    gameStatusEmoji =
      'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750849637/win_image_xhfxhf.jpg'

    gameStatusEmojiAlt = 'won emoji'
    gameStatusImageAlt = 'Smiling face with star eyes'
  } else if (result === 'LOSE') {
    gameStatusImage =
      'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750838362/Group_7602_qmpcas.jpg'
    gameStatusEmoji =
      'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750850626/loss_image_yfbzsb.jpg'

    gameStatusEmojiAlt = 'lose emoji'
    gameStatusImageAlt = 'Frowning face'
  } else {
    gameStatusImage =
      'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750838362/Group_7602_qmpcas.jpg'
    gameStatusEmoji =
      'https://res.cloudinary.com/dpwhxblgv/image/upload/v1750849747/draw_image_y3wt0a.jpg'

    gameStatusEmojiAlt = 'draw emoji'
    gameStatusImageAlt = 'Face without mouth'
  }

  return (
    <div className="rps-result-view-container">
      <h1 className="rps-result-view-heading">Rock Paper Scissor</h1>
      <h1 className="rps-result-view-heading">Rock Paper Scissor</h1>

      <div className="rps-game-result-card">
        <span className="score-card-text-container">
          <h2 className="score-card-text">Rock</h2>
          <h2 className="score-card-text">Paper</h2>
          <h2 className="score-card-text">Scissor</h2>
        </span>
        <img className="game-status-image" src={gameStatusImage} alt="" />
        <div className="rps-score-container">
          <p className="rps-score-container-heading">Score</p>
          <p className="rps-score-container-text">{score}</p>
        </div>
      </div>
      <div className="rps-sm-game-result-card">
        <span className="score-card-text-container">
          <h2 className="score-card-text">Rock</h2>
          <h2 className="score-card-text">Paper</h2>
          <h2 className="score-card-text">Scissor</h2>
        </span>
        <div className="rps-sm-img-score-container">
          <img
            className="game-status-image"
            src={gameStatusImage}
            alt={gameStatusImageAlt}
          />
        </div>
      </div>
      <div className="rps-user-choices-container">
        <div className="rps-user-choice">
          <h2 className="player-name">You</h2>
          <img
            className="rps-user-choice-img"
            src={userChoiceObj.imageUrl}
            alt={userChoiceObj.id}
          />
        </div>
        <div className="rps-user-choices-result-container">
          <img
            className="rps-game-status-emoji"
            src={gameStatusEmoji}
            alt={gameStatusEmojiAlt}
          />
          {result === 'WON' && <p className="rps-user-resut">YOU WON</p>}
          {result === 'DRAW' && <p className="rps-user-resut">IT IS DRAW</p>}
          {result === 'LOSE' && <p className="rps-user-resut">YOU LOSE</p>}
          <button
            type="button"
            className="rps-play-again-button"
            onClick={onClickPlayAgain}
          >
            Play Again
          </button>
        </div>
        <div className="rps-user-choice">
          <h2 className="player-name">Opponent</h2>
          <img
            className="rps-user-choice-img"
            src={gameChoiceObj.imageUrl}
            alt={gameChoiceObj.id}
          />
        </div>
      </div>
    </div>
  )
}

export default RockPaperScissorResultView
