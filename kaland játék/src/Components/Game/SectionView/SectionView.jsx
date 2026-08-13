import ChoiceList from "../Choices/ChoiceList";
import ravenShrineImage from "../../../assets/raven-shrine.png";

function SectionView({ section, showChoices = true }) {
  const imageUrl =
    section.id === "raven-shrine"
      ? ravenShrineImage
      : section.imageUrl;

  return (
    <section className="section-view">
      <p className="chapter-number">{section.chapter}. fejezet</p>

      <h1>{section.title}</h1>

      {imageUrl && (
        <img
          className="section-image"
          src={imageUrl}
          alt={section.title}
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      )}

      <p className="section-text">{section.text}</p>

      {showChoices && <ChoiceList choices={section.choices} />}
    </section>
  );
}

export default SectionView;
