import { Fragment, useState, useEffect, useRef } from "react";

import { motion } from "framer-motion";
import SongManager from "./SongManager.jsx";
import GuessBox from "./GuessBox.jsx";
import GameOptions from "./GameOptions.jsx";
import SongBox from "./SongBox.jsx";
import SongGuesser from "./SongGuesser.jsx";
import WinScreen from "./WinScreen.jsx";
import TitleBar from "./TitleBar.jsx";
import Instructions from "./Instructions.jsx";

function DailyGame() {
  const [startSong, setStartSong] = useState("");
  const [endSong, setEndSong] = useState("");
  const [currentSong, setCurrentSong] = useState("");
  const [songGuess, setSongGuess] = useState("");
  const [wonGame, setWonGame] = useState(false);
  const [difficulty, setDifficulty] = useState(2);
  const [guessedSongs, setGuessedSongs] = useState([]);
  const [graphBuilt, setBuilt] = useState(false);
  const [notSong, setNotSong] = useState(false);
  const [notNeighbor, setNotNeighbor] = useState(false);
  const [showMotifs, setShowMotifs] = useState(false);
  const [solution, setSolution] = useState([]);
  const [endScreen, setEndScreen] = useState(false);
  const [endlessMode, setEndlessMode] = useState(false);
  const [wonDaily, setWonDaily] = useState(false);
  const [pathRestored, setPathRestored] = useState(false);
  const [onRandom, setRandom] = useState(false);
  const [hideWin, setHideWin] = useState(false);
  const [songList, setSongList] = useState([]);
  const [onPhone, setPhone] = useState(window.innerWidth <= 480);
  const dailyProgressKey = `deltatune:daily:${new Date().toLocaleDateString()}`;
  const dailyPath = `deltatune:dailypath:${new Date().toLocaleDateString()}`;
  const SongManagerRef = useRef(null);

  useEffect(() => {
    const handleResize = () => {
      if (screen.width <= 480) {
        setPhone(true);
      } else {
        setPhone(false);
      }
    };
    handleResize();
    handleStartUp();
    window.addEventListener("resize", handleResize);
    return () => window.addEventListener("resize", handleResize);
  }, []);

  const handleStartUp = () => {
    // build graph
    setSongList(SongManagerRef.current.initializeSongs());
    setBuilt(true);
    //set win state
    //localStorage.clear();
    if (localStorage.getItem(dailyProgressKey) == "won") {
      setWonGame(true);
      setWonDaily(true);
      restorePath();
    }
  };

  //update songs when difficulty is changed
  useEffect(() => {
    if (graphBuilt) {
      newGame();
    }
  }, [difficulty, graphBuilt]);

  useEffect(() => {
    if (currentSong && currentSong != startSong) {
      setGuessedSongs((prevGuessedSongs) => [...prevGuessedSongs, currentSong]);
    }
  }, [currentSong]);
  useEffect(() => {
    localStorage.setItem(
      dailyPath,
      JSON.stringify(guessedSongs.map((song) => song.name)),
    );
  }, [guessedSongs, pathRestored]);

  const restorePath = () => {
    const path = localStorage.getItem(dailyPath);
    const newPath = [];
    if (!path) {
      return;
    }
    const restoredSongs = JSON.parse(path)
      .map((name) => {
        var tempSong = SongManagerRef.current.getSong(name);
        setGuessedSongs((prevSongs) => [...prevSongs, tempSong]);
      })
      .filter(Boolean);
    setPathRestored(true);
    //setGuessedSongs(restoredSongs);
  };

  const handleSubmit = () => {
    //if the guess is not a real song
    if (!SongManagerRef.current.getSong(songGuess)) {
      setNotSong(true);
      return false;
    }
    //check if neighbors with current song
    const nextResult = SongManagerRef.current.checkNeighbor(
      currentSong.name,
      songGuess,
    );
    //if not neighbors with first song do not continue
    if (!nextResult) {
      setNotNeighbor(true);
      return false;
    }
    setNotSong(false);
    setNotNeighbor(false);
    var guessedSong = SongManagerRef.current.getSong(songGuess);
    setCurrentSong(guessedSong);
    setSongGuess("");

    //check if song wins
    const finalResult = SongManagerRef.current.checkNeighbor(
      songGuess,
      endSong.name,
    );

    if (finalResult) {
      localStorage.setItem(dailyProgressKey, "won");
      setWonGame(true);
      if (!endlessMode) {
        setWonDaily(true);
      }
    }
  };

  function newGame() {
    var songs;
    songs = SongManagerRef.current.getSongs(endlessMode, difficulty);
    setStartSong(songs[0]);
    setEndScreen(false);
    setCurrentSong(songs[0]);
    setEndSong(songs[1]);
    console.log(dailyProgressKey);
    if (!dailyProgressKey) {
      //setGuessedSongs([]);
      setWonGame(false);
    }
    setSongGuess("");
    setShowMotifs(false);
    setSolution(
      SongManagerRef.current.getSolution(
        songs[2],
        songs[0].name,
        songs[1].name,
      ),
    );
  }

  function toggleMotifs() {
    setShowMotifs(!showMotifs);
  }
  return (
    <>
      <TitleBar onPhone={onPhone} />
      <div className="page-container">
        <SongManager ref={SongManagerRef} />
        <Instructions onPhone={onPhone} />
        <div className="instruction-header">Songs to Connect:</div>

        <hr />
        {!endlessMode && <div className="game-type">Daily Game</div>}
        {endlessMode && <div className="game-type">Endless Mode</div>}
        <GameOptions
          onToggleMotifs={toggleMotifs}
          showMotifs={showMotifs}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          setEndScreen={setEndScreen}
          endlessMode={endlessMode}
          onRandom={onRandom}
          setRandom={setRandom}
          setHideWin={setHideWin}
        />

        {(wonGame || endScreen) && (
          <WinScreen
            newGame={newGame}
            wonGame={wonGame}
            yourPath={guessedSongs}
            wonDaily={wonDaily}
            solution={solution}
            mode="daily"
            onRandom={onRandom}
            setDifficulty={setDifficulty}
            hideWin={hideWin}
            setHideWin={setHideWin}
            songManager={SongManagerRef.current}
          />
        )}

        <div className="song-container">
          <div className="motif-container">
            <SongBox song={startSong} showMotifs={showMotifs} />
          </div>
          {!onPhone && <div className="arrow">{"->"}</div>}
          {onPhone && <div className="arrow">{"\\/"}</div>}
          {guessedSongs.map((song, index) => {
            return (
              <Fragment key={index}>
                <div className="motif-container">
                  <SongBox song={song} showMotifs={showMotifs} />
                </div>
                {!onPhone && <div className="arrow">{"->"}</div>}
                {onPhone && <div className="arrow">{"\\/"}</div>}
              </Fragment>
            );
          })}
          {!wonGame && (
            <>
              <GuessBox />
              {!onPhone && <div className="arrow">{"->"}</div>}
              {onPhone && <div className="arrow">{"\\/"}</div>}
            </>
          )}
          <div className="motif-container">
            <SongBox song={endSong} showMotifs={showMotifs} />
          </div>
        </div>
        {!wonGame && (
          <SongGuesser
            onSubmit={handleSubmit}
            onSongGuess={setSongGuess}
            songGuess={songGuess}
            notSong={notSong}
            notNeighbor={notNeighbor}
            setNotNeighbor={setNotNeighbor}
            setNotSong={setNotSong}
            currentSong={currentSong}
            songList={songList}
          />
        )}
      </div>
    </>
  );
}

export default DailyGame;
