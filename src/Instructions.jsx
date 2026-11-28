import ExampleArrow from "./ExampleArrow";
const Instructions = ({ onPhone }) => {
  return (
    <>
      {" "}
      <div className="instruction">
        <div>
          Connect the 2 Undertale/Deltarune songs using their shared motifs!
          This can take multiple songs
        </div>
        <div className="further-instruction">
          You may have to chain more than one song to connect the 2.
        </div>
        <div className="further-instruction">Example:</div>
        {!onPhone && (
          <div className="example-container">
            <div className="example-song">Ghost Fight</div>
            <ExampleArrow songName="Ghost Fight" />
            <div className="example-song">Dummy!</div>
            <ExampleArrow songName="Dummy!" />
            <div className="example-song">BIG SHOT</div>
            <ExampleArrow songName="Freedom Motif" />
            <div className="example-song">THE WORLD REVOLVING</div>
          </div>
        )}
        {onPhone && (
          <>
            <div className="example-container">
              <div className="example-song">Ghost Fight</div>
              <ExampleArrow songName="Ghost Fight" />
              <div className="example-song">Dummy!</div>
            </div>
            <div className="example-container">
              <ExampleArrow songName="Dummy!" />
              <div className="example-song">BIG SHOT</div>
              <ExampleArrow songName="Freedom Motif" />
              <div className="example-song">THE WORLD REVOLVING</div>
            </div>
          </>
        )}
      </div>
    </>
  );
};
export default Instructions;
