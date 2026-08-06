import ChoiceList from "../Choices/ChoiceList";

function SectionView({ section, showChoices = true }) {
  return (
    <section className="section-view">
      <p className="chapter-number">{section.chapter}. fejezet</p>

      <h1>{section.title}</h1>

      {section.imageUrl && (
        <img
          className="section-image"
          src={section.imageUrl}
          alt={section.title}
        />
      )}

      <p className="section-text">{section.text}</p>

      {showChoices && <ChoiceList choices={section.choices} />}
    </section>
  );
}

export default SectionView;
