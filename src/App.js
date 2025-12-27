import { Switch, Route, Redirect } from "react-router-dom";
import Navbar from "./components/Navbar";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetails from "./components/BookDetails";
import UpdateAvailability from "./components/UpdateAvailability";

function App() {
  return (
    <div>
      <Navbar />
      <Switch>
        <Route exact path="/" component={BookList} />
        <Route path="/add" component={AddBook} />
        <Route path="/book/:id" component={BookDetails} />
        <Route path="/update/:id" component={UpdateAvailability} />
        <Redirect to="/" />
      </Switch>
    </div>
  );
}

export default App;
