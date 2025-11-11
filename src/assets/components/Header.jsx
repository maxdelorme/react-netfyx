import Title from "./Title";
import netflixLogo from "../img/netflix-logo.png";
const Header = (props) => {
  return (
    <header>
      <img src={netflixLogo} />
      <Title title={props.title}></Title>
    </header>
  );
};
export default Header;
