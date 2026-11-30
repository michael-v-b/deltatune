import { Link } from "react-router";

const SolutionSong = ({ songName, songManager }) => {
  var song = songManager.getSong(songName);
  var link = song.url;
  return (
    <Link to={link} className="solution-song">
      {songName}
    </Link>
  );
};
export default SolutionSong;
