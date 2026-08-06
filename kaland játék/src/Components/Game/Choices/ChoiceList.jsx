import ChoiceButton from "./ChoiceButton";

function ChoiceList({ choices = [] }) {
  if (choices.length === 0) {
    return <p>Nincsen választható lehetőség</p>;
  }

  return (
    <div className="choice-list">
      {choices.map((choice) => (
        <ChoiceButton key={choice.id} choice={choice} />
      ))}
    </div>
  );
}

export default ChoiceList;
