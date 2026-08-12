import { Container } from './components/Container';
import { Logo } from "./components/Logo";

import "./styles/theme.css";
import "./styles/global.css";

export function App() {
  return (
    <>
     <Container>
        <Logo/>
     </Container>
     
     <Container>
        <section>MENU</section>
     </Container>
    </>
  );
}
