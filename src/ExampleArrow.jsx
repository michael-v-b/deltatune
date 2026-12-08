const ExampleArrow = ({ songName }) => {
  return (
    <>
      <div className="example-arrow-container">
        <div className="example-arrow-song">through</div>
        <div className="example-arrow-song">
          {`'`}
          {songName}
          {`'`}
        </div>
        <div className="example-arrow>">{"->"}</div>
      </div>
    </>
  );
};
export default ExampleArrow;
