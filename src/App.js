import React, { Component } from "react";
import BasicInfo from "./components/BasicInfo";

class App extends Component {
  constructor(props) {
    super(props);

    this.state = {
      person:{},//meets EASY requirement  not sure if i had to keep or delete, did not display but kept in case since i use "people"
      people: [
        {
          id: 1,
          name: "Brittany Ramirez",
          phone: "(704) 930-4231",
          dob: "07/14/2002"
        },
        {
          id: 2,
          name: "Jordan Lee",
          phone: "(555) 987-6543",
          dob: "04/12/1999"
        },
        {
          id: 3,
          name: "Sam Patel",
          phone: "(555) 222-3333",
          dob: "09/30/2001"
        },
        {
          id: 4,
          name: "John Doe",
          phone:"(777) 888-9999",
          dob: "09/27/1994"

        },
        {
          id: 5,
          name: "Oliva Johnson",
          phone:"(704) 111-2222",
          dob:"04-23-2002"
        },
        {
          id: 6,
          name: "Joel Cruz",
          phone:"(777) 888-9999",
          dob: "11/22/1991"

        },
        {
          id: 7,
          name: "Alicia Romero",
          phone:"(704) 156-2672",
          dob:"05-13-2003"
        },
        {
          id: 8,
          name: "Camila Lee",
          phone:"(704) 123-4567",
          dob:"01-29-1990"
        },
        {
          id: 9,
          name: "Claudia Castillo",
          phone:"(980)369-1234",
          dob:"12-13-1984"
        },
        {
          id: 10,
          name: "Stephanie Pineda",
          phone:"(704) 987-6543",
          dob:"10-15-2010"
        }
      ]
    };
  }
render() {
  return (
    <div className="app-container">
      <h1 className="app-title">Contact Book</h1>

      <div className="book">
        {this.state.people.map((person) => (
          <BasicInfo key={person.id} person={person} />
        ))}
      </div>
    </div>
  );
  }
}
export default App;
