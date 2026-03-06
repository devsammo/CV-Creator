import '../component_styles/cv_display_styles.css'

function Cv_display(props) {
  return(
    <div class="cv_display">
      <div class="header width-100">
        <h1 class="header-name">{props.name}</h1>
      </div>
      <div class="display-personal-info">
        <div class="display-contact">
          <p class="header-text"><span class="bold">Email:</span> {props.email} </p>
          <p class="header-text"><span class="bold">Phone:</span> {props.phone} </p>
        </div>
        <div class="display_address">
          <p class="header-text"><span class="bold">Location:</span> {props.addressTown}, {props.addressCounty}, {props.addressCountry}</p>
        </div>
      </div>
      <div class="personal-desc width-100">
        <div class="header">
          <h1>Personal Summary</h1>
        </div>
        <p>{props.personalDesc}</p>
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
      <div class="width-100">
        <div class="header">
          <h1>Work Experience</h1>
        </div>
        <div class="display-work margin-bottom">
          <p><span className="bold title">{props.firstJobName}</span></p>
          <p>{props.firstJobTitle}</p>
          <p>Start date: {props.firstJobStartDate} | Leaving date: {props.firstJobEndDate}</p>
          <p>End: {props.firstJobEndDate}</p>
        </div>
        <div class="display-work">
          <p><span className="bold title">{props.secondJobName}</span></p>
          <p>{props.secondJobTitle}</p>
          <p>Start date: {props.secondJobStartDate} | Leaving date: {props.secondJobEndDate}</p>
          <p>End: {props.secondJobEndDate}</p>
        </div>
      </div>
      <div class="width-100 margin-bottom">
        <div class="header width-100">
          <h1>Education</h1>
        </div>
        <div class="school margin-bottom">
          <p><span className="bold title">{props.firstSchoolName}</span></p>
          <p>{props.firstSchoolQualification}</p>
          <p>Leaving date: {props.firstSchoolEndDate}</p>
        </div>
        <div class="school">
          <p><span className="bold title">{props.secondSchoolName}</span></p>
          <p>{props.secondSchoolQualification}</p>
          <p>Leaving date: {props.secondSchoolEndDate}</p>
        </div>
      </div>
    </div>
  )
}

export default Cv_display;