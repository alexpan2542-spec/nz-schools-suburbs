import Icon from "../icons/Icon";
import { ICON_SHAPES, type IconGroup, type IconName } from "../icons/iconShapes";
import "./AboutApp.css";

const GROUPS: IconGroup[] = ["Map & search", "School facts", "Suburb facts", "Contact", "Controls"];
const NAMES = Object.keys(ICON_SHAPES) as IconName[];

// The "About this app" dialog's content: what the app is, who it's for, and
// every icon with what it means. The icons come from icons/iconShapes.ts, so a
// new icon there shows here by itself.
export default function AboutApp() {
  return (
    <div className="about-app">
      <section>
        <h3>What is NZ Schools &amp; Suburbs?</h3>
        <p>
          A map for families new to New Zealand. It brings official open data together in one
          place: school zones, school facts (roll, Equity Index, NCEA, donations) and suburb
          facts (rent, population, income, homes), so you can choose where to live and which
          school suits your children.
        </p>
      </section>

      <section>
        <h3>Who is it for?</h3>
        <ul>
          <li>Parents who have just arrived in NZ, or are planning to move.</li>
          <li>Families choosing a suburb to rent in, near the right school.</li>
          <li>Anyone who wants to check a school zone or what renters really pay.</li>
        </ul>
      </section>

      <section>
        <h3>Icons</h3>
        <p className="about-app__note">
          The icons used in this app and what each one means.
        </p>
        {GROUPS.map((group) => (
          <div key={group} className="about-app__group">
            <h4>{group}</h4>
            <ul className="about-app__icons">
              {NAMES.filter((name) => ICON_SHAPES[name].group === group).map((name) => (
                <li key={name}>
                  <span className="about-app__icon">
                    <Icon name={name} size={24} />
                  </span>
                  <span>
                    <strong>{ICON_SHAPES[name].label}</strong>
                    <span className="about-app__used">{ICON_SHAPES[name].usedFor}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <p className="about-app__note">
        A non-commercial learning project. Data from the Ministry of Education, ERO, Tenancy
        Services (MBIE) and Stats NZ. It can be out of date: check with the school before you
        decide.
      </p>
    </div>
  );
}
