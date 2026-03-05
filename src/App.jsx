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
  const [email, setEmail] = React.useState("");
  const [phone, setPhone] = React.useState();
  const [personalDescription, setPersonalDescription] = React.useState("");


  const [addressTown, setAddressTown] = React.useState("");
  const [addressCounty, setAddressCounty] = React.useState("");
  const [addressCountry, setAddressCountry] = React.useState("");

  const [skillOneName, setSkillOneName] = React.useState("");
  const [skillOneDesc, setSkillOneDesc] = React.useState("");
  const [skillTwoName, setSkillTwoName] = React.useState("");
  const [skillTwoDesc, setSkillTwoDesc] = React.useState("");
  const [skillThreeName, setSkillThreeName] = React.useState("");
  const [skillThreeDesc, setSkillThreeDesc] = React.useState("");

  const [firstJobName, setFirstJobName] = React.useState("");
  const [firstJobTitle, setFirstJobTitle] = React.useState("");
  const [firstJobStartDate, setFirstJobStartDate] = React.useState();
  const [firstJobEndate, setFirstJobEndDate] = React.useState();
  const [secondJobName, setSecondJobName] = React.useState("");
  const [secondJobTitle, setSecondJobTitle] = React.useState("");
  const [secondJobStartDate, setSecondJobStartDate] = React.useState();
  const [secondJobEndDate, setSecondJobEndDate] = React.useState();

  const [firstSchoolName, setFirstSchoolName] = React.useState("");
  const [firstSchoolQualification, setFirstSchoolQualification] = React.useState("");
  const [firstSchoolEndDate, setFirstSchoolEndDate] = React.useState();
  const [secondSchoolName, setSecondSchoolName] = React.useState("");
  const [secondSchoolQualification, setSecondSchoolQualification] = React.useState("");
  const [secondSchoolEndDate, setSecondSchoolEndDate] = React.useState();

  return (
    <>
      <Navbar 
        handleEditClick={editOnClick} 
        handleViewClick={viewOnClick}
      />
      { showEdit ? 
        <Cv_form 
          name={name} 
          setName={setName}
          email={email}
          setEmail={setEmail}
          phone={phone}
          setPhone={setPhone}
          personalDescription={personalDescription}
          setPersonalDescription={setPersonalDescription}
          skillOneName={skillOneName}
          setSkillOneName={setSkillOneName}
          skillOneDesc={skillOneDesc}
          setSkillOneDesc={setSkillOneDesc}
          skillTwoName={skillTwoName}
          setSkillTwoName={setSkillTwoName}
          skillTwoDesc={skillTwoDesc}
          setSkillTwoDesc={setSkillTwoDesc}
          skillThreeName={skillThreeName}
          setSkillThreeName={setSkillThreeName}
          skillThreeDesc={skillThreeDesc}
          setSkillThreeDesc={setSkillThreeDesc}
          addressTown={addressTown}
          setAddressTown={setAddressTown}
          addressCounty={addressCounty}
          setAddressCounty={setAddressCounty}
          addressCountry={addressCountry}
          setAddressCountry={setAddressCountry}
          firstJobName={firstJobName}
          setFirstJobName={setFirstJobName}
          firstJobTitle={firstJobTitle}
          setFirstJobTitle={setFirstJobTitle}
          firstJobStartDate={firstJobStartDate}
          setFirstJobStartDate={setFirstJobStartDate}
          firstJobEndate={firstJobEndate}
          setFirstJobEndDate={setFirstJobEndDate}
          secondJobName={secondJobName}
          setSecondJobName={setSecondJobName}
          secondJobTitle={secondJobTitle}
          setSecondJobTitle={setSecondJobTitle}
          secondJobStartDate={secondJobStartDate}
          setSecondJobStartDate={setSecondJobStartDate}
          secondJobEndDate={secondJobEndDate}
          setSecondJobEndDate={setSecondJobEndDate}
          firstSchoolName = {firstSchoolName}
          setFirstSchoolName = {setFirstSchoolName}
          firstSchoolQualification = {firstSchoolQualification}
          setFirstSchoolQualification = {setFirstSchoolQualification}
          firstSchoolEndDate = {firstSchoolEndDate}
          setFirstSchoolEndDate = {setFirstSchoolEndDate}
          secondSchoolName = {secondSchoolName}
          setSecondSchoolName = {setSecondSchoolName}
          secondSchoolQualification = {secondSchoolQualification}
          setSecondSchoolQualification = {setSecondSchoolQualification}
          secondSchoolEndDate = {secondSchoolEndDate}
          setSecondSchoolEndDate = {setSecondSchoolEndDate}
          handleViewClick = {viewOnClick}
        /> : 
        <Cv_display 
          name={name}
          email={email}
          phone={phone}
          addressTown={addressTown}
          addressCounty={addressCounty}
          addressCountry={addressCountry}
          personalDescription={personalDescription}
          skillOneName={skillOneName}
          skillOneDesc={skillOneDesc}
          skillTwoName={skillTwoName}
          skillTwoDesc={skillTwoDesc}
          skillThreeName={skillThreeName}
          skillThreeDesc={skillThreeDesc}
          firstJobName={firstJobName}
          firstJobTitle={firstJobTitle}
          firstJobStartDate={firstJobStartDate}
          firstJobEndate={firstJobEndate}
          secondJobName={secondJobName}
          secondJobTitle={secondJobTitle}
          secondJobStartDate={secondJobStartDate}
          secondJobEndDate={secondJobEndDate}
          firstSchoolName = {firstSchoolName}
          firstSchoolQualification = {firstSchoolQualification}
          firstSchoolEndDate = {firstSchoolEndDate}
          secondSchoolName = {secondSchoolName}
          secondSchoolQualification = {secondSchoolQualification}
          secondSchoolEndDate = {secondSchoolEndDate}
        /> }
    </>
  )
}

Cv_display.defaultProps = {
  name: "Sam W",
  email: "samtwright@outlook.com"
};

export default App
