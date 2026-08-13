import "./HomePage.css";
import bookCover from "../../assets/halallabirintus.jpg";
import { Link } from "react-router-dom";

function HomePage() {
  return (
    <main className="homepage">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Halállabirintus</h1>

          <h2>A főhős Te vagy!</h2>

          <p>
            Egy klasszikus könyv-kalandjáték újragondolva modern, webes
            formában.
          </p>

          <a href="#about" className="hero-button">
            Tudj meg többet
          </a>
        </div>

        <img
          src={bookCover}
          alt="Halállabirintus könyv borító"
          className="book-cover"
        />
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <h2>Mi az a Halállabirintus?</h2>

        <p>
          A <strong>Halállabirintus</strong> (Deathtrap Dungeon) Ian Livingstone
          egyik legismertebb könyv-kalandjátéka.
        </p>

        <p>
          A történet különlegessége, hogy az olvasó nem csak követi az
          eseményeket, hanem ő maga irányítja a főhőst. Döntéseket hoz, harcol,
          tárgyakat gyűjt, és ezek alapján alakul tovább a történet.
        </p>
      </section>

      {/* PROJECT */}
      <section className="section dark-section">
        <h2>A projekt ötlete</h2>

        <p>
          A projektünk célja, hogy a klasszikus könyv-kalandjáték élményét egy
          modern webes játékká alakítsuk.
        </p>

        <p>
          Ahelyett, hogy a játékosnak egy könyv oldalai között kellene ugrálnia,
          a weboldalon keresztül fedezheti fel a Halállabirintus világát.
        </p>
      </section>

      {/* WHAT IS GAMEBOOK */}
      <section className="section">
        <h2>Mi az a könyv-kalandjáték?</h2>

        <p>
          A könyv-kalandjáték egy interaktív történet, amelyben
          <strong> te döntöd el, hogyan folytatódjon a kaland.</strong>
        </p>

        <div className="choices">
          <div className="choice-card">
            🚪
            <h3>Döntések</h3>
            <p>Belépsz az ajtón vagy továbbmész a folyosón?</p>
          </div>

          <div className="choice-card">
            ⚔️
            <h3>Harc</h3>
            <p>Megküzdesz az ellenféllel vagy megpróbálsz elmenekülni?</p>
          </div>

          <div className="choice-card">
            🎒
            <h3>Tárgyak</h3>
            <p>Különleges tárgyakat találhatsz és használhatsz.</p>
          </div>
        </div>
      </section>

      {/* AUTHOR */}
      <section className="section dark-section">
        <h2>Ki az az Ian Livingstone?</h2>

        <p>
          Ian Livingstone brit író és játéktervező, aki Steve Jacksonnal együtt
          létrehozta a<strong> Fighting Fantasy</strong> könyv-kalandjáték
          sorozatot.
        </p>

        <p>
          Könyveiben a fantasy történeteket szerepjátékos elemekkel kombinálta.
          A játékos harcolhat, tárgyakat szerezhet, és saját döntéseivel
          alakíthatja a történetet.
        </p>
      </section>

      {/* START GAME */}
      <section className="start-section">
        <h2>A főhős most Te vagy.</h2>

        <p>Vajon sikerül élve kijutnod a Halállabirintusból?</p>

        <Link to="/" className="start-button">
          Belépek a labirintusba
        </Link>
      </section>
    </main>
  );
}

export default HomePage;
