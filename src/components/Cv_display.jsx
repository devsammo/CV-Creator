import '../component_styles/cv_display_styles.css'

function Cv_display(props) {
  return(
    <div class="cv_display">
      <div class="display_personal">
        <p>{props.name}</p>
        <p>{props.email}</p>
        <p>{props.phone}</p>
        <p>{props.personalDescription}</p>
      </div>
      <div class="display_address">
        <p>{props.addressStreet}</p>
        <p>{props.addressTown}</p>
        <p>{props.addressPostcode}</p>
      </div>
      <div class="display_work">
        <h1>Work Experience</h1>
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
      <div class="display_education">
        <h1>Education</h1>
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