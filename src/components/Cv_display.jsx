import '../component_styles/cv_display_styles.css'

function Cv_display(props) {
  return(
    <div class="cv_display">
      <div class="header width-100">
        <h1>{props.name}</h1>
      </div>
      <div class="display-personal-info">
        <div class="display-contact">
          <p><span class="bold">Email:</span> {props.email} </p>
          <p><span class="bold">Phone:</span> {props.phone} </p>
        </div>
        <div class="display_address">
          <p><span class="bold">Location:</span> {props.addressTown}, {props.addressCounty}, {props.addressCountry}</p>
        </div>
      </div>
      <div class="width-100">
        <div class="header">
          <h1>Personal Summary</h1>
        </div>
        <p>{props.personalDescription}</p>
      </div>
      <div class="display-skills width-100">
        <div class="header">
          <h1>Skills</h1>
        </div>
        <div class="skill">
          <p><span class="bold">{props.skillOneName}</span></p>
          <p>{props.skillOneDesc}</p>
        </div>
        <div class="skill">
          <p><span class="bold">{props.skillTwoName}</span></p>
          <p>{props.skillTwoDesc}</p>
        </div>
        <div class="skill">
          <p><span class="bold">{props.skillThreeName}</span></p>
          <p>{props.skillThreeDesc}</p>
        </div>
      </div>
      <div class="display_work width-100">
        <div class="header">
          <h1>Work Experience</h1>
        </div>
        <div class="display_work_first">
          <p>{props.firstJobName}</p>
          <p>{props.firstJobTitle}</p>
          <p>{props.firstJobStartDate}</p>
          <p>{props.firstJobEndDate}</p>
        </div>
        <div class="display_work_second">
          <p>{props.secondJobName}</p>
          <p>{props.secondJobTitle}</p>
          <p>{props.secondJobStartDate}</p>
          <p>{props.secondJobEndDate}</p>
        </div>
      </div>
      <div class="display_education width-100">
        <div class="header width-100">
          <h1>Education</h1>
        </div>
        <div class="display_education_first">
          <p>{props.firstSchoolName}</p>
          <p>{props.firstSchoolQualification}</p>
          <p>{props.firstSchoolEndDate}</p>
        </div>
        <div class="display_education_second">
          <p>{props.secondSchoolName}</p>
          <p>{props.secondSchoolQualification}</p>
          <p>{props.secondSchoolEndDate}</p>
        </div>
      </div>
    </div>
  )
}

export default Cv_display;