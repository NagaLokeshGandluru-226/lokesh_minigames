import {Component} from 'react'
import ReactModal from 'react-modal'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'

import MemoryMatrixRulesView from '../MemoryMatrixRulesView'
import MemoryMatrixResultView from '../MemoryMatrixResultView'

import './index.css'

const gameStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  end: 'END',
}

class MemoryMatrix extends Component {
  state = {
    level: 1,
    gridSize: 3,
    highlightedBoxes: [],
    selectedBoxes: [],
    isClickable: false,
    gameStatus: gameStatusConstants.initial,
    isRulesOpen: false,
    score: 0,
    maxLevel: 15,
    timeoutId: null,
    wrongSelection: null,
    isWrongClick: false,
    completedLevel: 0,
  }

  componentWillUnmount() {
    const {timeoutId} = this.state
    if (timeoutId) clearTimeout(timeoutId)
  }

  initializeGame = () => {
    const {gridSize} = this.state
    const totalBoxes = gridSize * gridSize
    const highlightedBoxes = []

    while (highlightedBoxes.length < gridSize) {
      const randomIndex = Math.floor(Math.random() * totalBoxes)
      if (!highlightedBoxes.includes(randomIndex)) {
        highlightedBoxes.push(randomIndex)
      }
    }

    this.setState(
      {
        highlightedBoxes,
        selectedBoxes: [],
        isClickable: false,
        wrongSelection: null,
      },
      () => {
        const showTimer = setTimeout(() => {
          const hideTimer = setTimeout(() => {
            const {selectedBoxes, gameStatus, level} = this.state
            if (
              selectedBoxes.length === 0 &&
              gameStatus === gameStatusConstants.inProgress
            ) {
              this.setState({
                gameStatus: gameStatusConstants.end,
                completedLevel: level - 1,
              })
            }
          }, gridSize * 1000)

          this.setState({
            isClickable: true,
            timeoutId: hideTimer,
          })
        }, gridSize * 1000)

        this.setState({timeoutId: showTimer})
      },
    )
  }

  startGame = () => {
    this.setState(
      {
        gameStatus: gameStatusConstants.inProgress,
        level: 1,
        gridSize: 3,
        score: 0,
        completedLevel: 0,
        isWrongClick: false,
        wrongSelection: null,
      },
      this.initializeGame,
    )
  }

  onClickBackButton = () => {
    const {history} = this.props
    history.replace('/')
  }

  toggleRulesModal = () => {
    this.setState(prevState => ({isRulesOpen: !prevState.isRulesOpen}))
  }

  handleBoxClick = boxId => {
    const {
      timeoutId,
      isClickable,
      highlightedBoxes,
      selectedBoxes,
      level,
    } = this.state

    if (timeoutId) {
      clearTimeout(timeoutId)
      this.setState({timeoutId: null})
    }

    if (!isClickable) return
    if (selectedBoxes.includes(boxId)) return

    const isCorrect = highlightedBoxes.includes(boxId)

    if (isCorrect) {
      const newSelectedBoxes = [...selectedBoxes, boxId]
      this.setState({selectedBoxes: newSelectedBoxes}, () => {
        if (newSelectedBoxes.length === highlightedBoxes.length) {
          this.moveToNextLevel()
        }
      })
    } else {
      // No setTimeout — transition to end immediately so tests can detect it
      this.setState({
        wrongSelection: boxId,
        isWrongClick: true,
        completedLevel: level - 1,
        isClickable: false,
        gameStatus: gameStatusConstants.end,
      })
    }
  }

  moveToNextLevel = () => {
    const {level, maxLevel, gridSize, score} = this.state
    const nextLevel = level + 1

    if (nextLevel > maxLevel) {
      this.setState({
        gameStatus: gameStatusConstants.end,
        completedLevel: maxLevel,
        level: nextLevel,
        gridSize: gridSize + 1,
        score: score + 10,
      })
    } else {
      this.setState(
        {
          level: nextLevel,
          gridSize: gridSize + 1,
          score: score + 10,
        },
        this.initializeGame,
      )
    }
  }

  renderBoxes = () => {
    const {
      gridSize,
      highlightedBoxes,
      selectedBoxes,
      isClickable,
      wrongSelection,
    } = this.state
    const totalBoxes = gridSize * gridSize
    const boxes = []

    for (let i = 0; i < totalBoxes; i += 1) {
      let boxClass = 'mm-box'
      const testId = highlightedBoxes.includes(i)
        ? 'highlighted'
        : 'notHighlighted'

      if (isClickable) {
        if (selectedBoxes.includes(i)) {
          boxClass += ' mm-highlighted-box'
        } else if (i === wrongSelection) {
          boxClass += ' mm-wrong-box'
        }
      } else if (highlightedBoxes.includes(i)) {
        boxClass += ' mm-highlighted-box'
      }

      boxes.push(
        <li key={i}>
          <button
            type="button"
            className={boxClass}
            onClick={() => this.handleBoxClick(i)}
            data-testid={testId}
            disabled={!isClickable}
          >
            {' '}
          </button>
        </li>,
      )
    }

    return boxes
  }

  renderRulesView = () => (
    <MemoryMatrixRulesView
      onClickBackButton={this.onClickBackButton}
      startGame={this.startGame}
    />
  )

  renderGamePlayView = () => {
    const {level, isRulesOpen, gridSize} = this.state

    return (
      <div className="mm-game-play-container">
        <div className="mm-buttons-conatiner">
          <button
            type="button"
            className="mm-back-button"
            onClick={this.onClickBackButton}
          >
            <BiArrowBack /> Back
          </button>
          <button
            type="button"
            className="mm-rules-button"
            onClick={this.toggleRulesModal}
          >
            Rules
          </button>
          <ReactModal
            isOpen={isRulesOpen}
            onRequestClose={this.toggleRulesModal}
            className="mm-custom-modal"
            overlayClassName="mm-custom-overlay"
          >
            <h1 className="rps-modal-heading">Rules</h1>
            <ul className="mm-rules-modal-list">
              <li className="mm-rules-modal-rule">
                In each level of the Game, Users should be able to see the Grid
                with (N X N) size starting from 3 and the grid will highlight N
                cells in Blue, the N highlighted cells will be picked randomly.
              </li>
              <li className="mm-rules-modal-rule">
                The highlighted cells will remain N seconds for the user to
                memorize the cells. At this point, the user should not be able
                to perform any action.
              </li>
              <li className="mm-rules-modal-rule">
                After N seconds, the grid will clear the N highlighted cells.
              </li>
              <li className="mm-rules-modal-rule">
                At N seconds, the user can click on any cell. Clicking on a cell
                that was highlighted before it will turn blue. Clicking on the
                other cells that were not highlighted before then will turn to
                red.
              </li>
              <li className="mm-rules-modal-rule">
                The user should be promoted to the next level if they guess all
                N cells correctly in one attempt.
              </li>
              <li className="mm-rules-modal-rule">
                The user should be taken to the results page if the user clicks
                on the wrong cell.
              </li>
              <li className="mm-rules-modal-rule">
                If the user completed all the levels, then the user should be
                taken to the results page.
              </li>
            </ul>
            <button
              type="button"
              data-testid="close"
              onClick={this.toggleRulesModal}
              className="close-button"
              aria-label="close button"
            >
              <CgClose />
            </button>
          </ReactModal>
        </div>
        <h1 className="mm-game-heading">Memory Matrix</h1>
        <p className="mm-level-heading">Level - {level}</p>
        <ul
          className="mm-boxes-container"
          style={{
            gridTemplateColumns:
              level <= 5
                ? `repeat(${gridSize}, minmax(30px, 1fr))`
                : `repeat(auto-fit, minmax(30px, 1fr))`,
          }}
        >
          {this.renderBoxes()}
        </ul>
      </div>
    )
  }

  playAgain = () => {
    this.setState(
      {
        level: 1,
        gridSize: 3,
        score: 0,
        completedLevel: 0,
        isWrongClick: false,
        wrongSelection: null,
        gameStatus: gameStatusConstants.inProgress,
      },
      this.initializeGame,
    )
  }

  renderGameResultView = () => {
    const {completedLevel, score, maxLevel, isWrongClick} = this.state

    return (
      <MemoryMatrixResultView
        level={completedLevel}
        score={score}
        maxLevel={maxLevel}
        isWrongClick={isWrongClick}
        onClickPlayAgain={this.playAgain}
      />
    )
  }

  renderGame() {
    const {gameStatus} = this.state

    switch (gameStatus) {
      case gameStatusConstants.initial:
        return this.renderRulesView()
      case gameStatusConstants.inProgress:
        return this.renderGamePlayView()
      case gameStatusConstants.end:
        return this.renderGameResultView()
      default:
        return null
    }
  }

  render() {
    return this.renderGame()
  }
}

export default MemoryMatrix
