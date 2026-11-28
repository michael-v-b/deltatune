import TitleBar from "./TitleBar.jsx";
const Thanks = () => {
  return (
    <>
      <TitleBar />
      <div className="thanks-container">
        <div className="thanks-title">Thanks</div>
        <div className="thanks-paragraph">
          I wanted to dedicate this page to the resources that I used when
          assigning themes to songs:
        </div>
        <div className="thanks-to"> Thank you to:</div>

        <a href="https://moxisweb.github.io/drmv/" className="thanks-item">
          -Moxis's Deltarune Music Visualizer
        </a>
        <a
          href="https://jcoxeye.github.io/leitmotif-index/main.html"
          className="thanks-item"
        >
          -JCoxeye's Leitmotif Index
        </a>
        <a
          href="https://undertale.wiki/w/UNDERTALE_Soundtrack"
          className="thanks-item"
        >
          -The Undertale Soundtrack Wiki
        </a>
        <a
          href="https://deltarune.fandom.com/wiki/Leitmotifs"
          className="thanks-item"
        >
          -The Deltarune Leitmotifs Wiki
        </a>

        <div className="thanks-to thanks-attribute-to">Attributions:</div>
        <div className="thanks-attribution">
          The FontStruction “8bitoperator”
          (https://fontstruct.com/fontstructions/show/534034) by “nipcen” is
          licensed under a Creative Commons Attribution Share Alike license.
          Undertale, Deltarune, and all materials derived from them are © Toby
          Fox.
        </div>
      </div>
    </>
  );
};
export default Thanks;
