import ExampleArrow from "./ExampleArrow";
const Instructions = () => {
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
        <div className="example-container">
          <div className="example-song">ASGORE</div>
          <ExampleArrow songName="Asgore's theme" />
          <div className="example-song">Bring It In, Guys!</div>
          <ExampleArrow songName="Once Upon A Time" />
          <div className="example-song">Beginning</div>
          <ExampleArrow songName="Don't Forget" />
          <div className="example-song">THE WORLD REVOLVING</div>
        </div>
      </div>
    </>
  );
};
export default Instructions;
