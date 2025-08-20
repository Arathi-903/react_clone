import Food from "./food.jsx";
import Footer from "./footer.jsx";
import Header from "./Header.jsx";
import State from "./state.jsx";
import Time from "./Time.jsx";
import Student from "./Student.jsx";
import Click from "./Click.jsx";
import Change from "./Change.jsx";
import Ternary from "./Ternary.jsx";
import Router from "./Router.jsx";


function App(){
  return (
    <>
    <Header />
    <Footer />
    <Food />
    <State />
    <Time />
    <Student name="John Doe" age={20} isStudent={true} />
    <Student name="Jane Smith" age={22} isStudent={false} />
    <Click/>
    <Change/>
    <Ternary />
    <Router />
    

  
    </>
  );
}
export default App;
