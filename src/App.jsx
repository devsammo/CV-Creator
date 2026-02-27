import './App.css'
import Cv_form from './components/Cv_form';
import Cv_display from './components/Cv_display';
import Navbar from './components/Navbar';
import React from "react";

function App() {
  const [showEdit, setShowEdit] = React.useState(true);
  const viewOnClick = () => {
    setShowEdit(false);
  }
  const editOnClick = () => {
    setShowEdit(true);
  }

  const [name, setName] = React.useState("");

  return (
    <>
      <Navbar handleEditClick={editOnClick} handleViewClick={viewOnClick}/>
      { showEdit ? <Cv_form name={name} setName={setName}/> : <Cv_display name={name} /> }
    </>
  )
}

export default App
