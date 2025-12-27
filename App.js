import React from "react";
import { Switch, Route } from "react-router-dom";
import BookList from "./components/BookList";
import AddBook from "./components/AddBook";
import BookDetails from "./components/BookDetails";
import UpdateAvailability from "./components/UpdateAvailability";

const App = () => {
  return (
    <Switch>
      <Route exact path="/" component={BookList} />
      <Route path="/add" component={AddBook} />
      <Route path="/book/:id" component={BookDetails} />
      <Route path="/update/:id" component={UpdateAvailability} />
    </Switch>
  );
};

export default App;