function Menubutton({ text, onClick }) {
  return (
    <button onClick={onClick} className="menu-button">
      {text}
    </button>
  );
}

export default Menubutton;
