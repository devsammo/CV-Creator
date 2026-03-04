import '../component_styles/cv_form_styles.css'

function Cv_form(props) {
  return (
    <div class="cv_form">
      <form action="">
        <fieldset>
          <legend>Personal</legend>
          <p>Let people know who you are and how to contact you.</p>
          <div class="form-personal">
            <div class="personal">
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" class="form-start-col-2" value={props.name} onChange={(event) => props.setName(event.target.value)}/><br />
              <label htmlFor="email" class="form-start-col-1">Email:</label>
              <input type="email" id="email" name="email" class="form-start-col-2" value={props.email} onChange={(event) => props.setEmail(event.target.value)}/><br />
              <label htmlFor="phone" class="form-start-col-1">Phone:</label>
              <input type="number" id="phone" name="phone" class="form-start-col-2" value={props.phone} onChange={(event) => props.setPhone(event.target.value)}/><br />
              <label htmlFor="personal_description" class="form-start-col-1">Self summary:</label>
              <input type="text" name='personal_description' id='personal_description' class="form-start-col-2" value={props.personalDescritpion} onChange={(event) => props.setPersonalDescription(event.target.value)}/>
            </div>
            <div class="address">
              <label htmlFor="address_street" class="form-start-col-1">First line of your address:</label>
              <input type="text" id="address_street" name="address_street" class="form-start-col-2" value={props.addressStreet} onChange={(event) => props.setAddressStreet(event.target.value)}/><br />
              <label htmlFor="address_town" class="form-start-col-1">Town:</label>
              <input type="text" id="address_town" name="address_town" class="form-start-col-2" value={props.addressTown} onChange={(event) => props.setAddressTown(event.target.value)}/><br />
              <label htmlFor="address_postcode" class="form-start-col-1">Postcode:</label>
              <input type="text" id="address_postcode" name="address_postcode" class="form-start-col-2" value={props.addressPostcode} onChange={(event) => props.setAddressPostcode(event.target.value)}/>
            </div>
          </div>
        </fieldset>
        <fieldset>
          <legend>Skills</legend>
          <p>Enter a few of your skills and describe some experience that you have with them.</p>
          <div class="skills">
            <div class="skill">
              <label htmlFor="skill_one_name" class="form-start-col-1">Skill name:</label>
              <input type="text" name="skill_one_name" class="form-start-col-2" value={props.skill_one_name} onChange={(event) => props.setSkillOneName(event.target.value)}/><br />
              <label htmlFor="skill_one_description" class="form-start-col-1">How you have used it:</label>
              <input type="text" name="skill_one_description" class="form-start-col-2" value={props.skill_one_description} onChange={(event) => props.setSkillOneDescription(event.target.value)}/>
            </div>
            <div class="skill">
              <label htmlFor="skill_two_name" class="form-start-col-1">Skill name:</label>
              <input type="text" name="skill_two_name" class="form-start-col-2" value={props.skill_two_name} onChange={(event) => props.setSkillTwoName(event.target.value)}/><br />
              <label htmlFor="skill_two_description" class="form-start-col-1">How you have used it:</label>
              <input type="text" name="skill_two_description" class="form-start-col-2" value={props.skill_two_description} onChange={(event) => props.setSkillTwoDescription(event.target.value)}/>
            </div>
            <div class="skill">
              <label htmlFor="skill_three_name" class="form-start-col-1">Skill name:</label>
              <input type="text" name="skill_three_name" class="form-start-col-2" value={props.skill_three_name} onChange={(event) => props.setSkillThreeName(event.target.value)}/><br />
              <label htmlFor="skill_three_description" class="form-start-col-1">How you have used it:</label>
              <input type="text" name="skill_three_description" class="form-start-col-2" value={props.skill_three_description} onChange={(event) => props.setSkillThreeDescription(event.target.value)}/>
            </div>
          </div>
        </fieldset>
        <fieldset>
          <div class="form-experience">
            <legend>Experience</legend>
            <p>Write a little about where you have previously worked.</p>
            <div class="first_job work">
              <label htmlFor="first_work_name" class="form-start-col-1">Workplace name:</label>
              <input type="text" name="first_work_name" id="first_work_name" class="form-start-col-2" value={props.firstJobName} onChange={(event) => props.setFirstJobName(event.target.value)}/><br />
              <label htmlFor="first_job_title" class="form-start-col-1">Job title:</label>
              <input type="text" name='first_job_title' id='first_job_title' class="form-start-col-2" value={props.firstJobTitle} onChange={(event) => props.setFirstJobTitle(event.target.value)}/><br />
              <label htmlFor="first_job_start_date" class="form-start-col-1">Work start date:</label>
              <input type="date" name='first_job_start_date' id='first_job_start_date' class="form-start-col-2" value={props.firstJobStartDate} onChange={(event) => props.setFirstJobStartDate(event.target.value)}/><br />
              <label htmlFor="first_job_end_date" class="form-start-col-1">Work end date:</label>
              <input type="date" name='first_job_end_date' id='first_job_end_date' class="form-start-col-2" value={props.firstJobEndDate} onChange={(event) => props.setFirstJobEndDate(event.target.value)}/>
            </div>
            <div class="second_job work">
              <label htmlFor="second_work_name" class="form-start-col-1">Workplace name:</label>
              <input type="text" name="second_work_name" id="second_work_name" class="form-start-col-2" value={props.secondJobName} onChange={(event) => props.setSecondJobName(event.target.value)}/><br />
              <label htmlFor="second_job_title" class="form-start-col-1">Job title:</label>
              <input type="text" name='job_title' id='second_job_title' class="form-start-col-2" value={props.secondJobTitle} onChange={(event) => props.setSecondJobTitle(event.target.value)}/><br />
              <label htmlFor="second_job_start_date" class="form-start-col-1">Work start date:</label>
              <input type="date" name='job_start_date' id='second_job_start_date' class="form-start-col-2" value={props.secondJobStartDate} onChange={(event) => props.setSecondJobStartDate(event.target.value)}/><br />
              <label htmlFor="second_job_end_date" class="form-start-col-1">Work end date:</label>
              <input type="date" name='second_job_end_date' id='second_job_end_date' class="form-start-col-2" value={props.secondJobEndDate} onChange={(event) => props.setSecondJobEndDate(event.target.value)}/>
            </div>
          </div>
        </fieldset>
        <fieldset>
          <legend>Education</legend>
          <p>Lastly, enter some information about where you went to school.</p>
          <div class="education">
            <div class="first_school">
              <label htmlFor="name_of_school_first" class="form-start-col-1">School name:</label>
              <input type="text" name='name_of_school_first' id='name_of_school_first' class="form-start-col-2" value={props.firstSchoolName} onChange={(event) => props.setFirstSchoolName(event.target.value)}/><br />
              <label htmlFor="school_qualification_name" class="form-start-col-1">Start date:</label>
              <input type="date" name='school_qualification_name' id='school_qualification_name' class="form-start-col-2" value={props.firstSchoolQualification} onChange={(event) => props.setFirstSchoolQualification(event.target.value)}/><br />
              <label htmlFor="school_end_date_first" class="form-start-col-1">End date:</label>
              <input type="date" name='school_end_date_first' id='school_end_date_first' class="form-start-col-2" value={props.firstSchoolEndDate} onChange={(event) => props.setFirstSchoolEndDate(event.target.value)}/>
            </div>
            <div class="second_school">
              <label htmlFor="name_of_school_second" class="form-start-col-1">School name:</label>
              <input type="text" name='name_of_school_second' id='name_of_school_second' class="form-start-col-2" value={props.secondSchoolName} onChange={(event) => props.setSecondSchoolName(event.target.value)}/><br />
              <label htmlFor="school_start_date_second" class="form-start-col-1">Start date:</label>
              <input type="date" name='school_start_date_second' id='school_start_date_second' class="form-start-col-2" value={props.secondSchoolQualification} onChange={(event) => props.setSecondSchoolQualification(event.target.value)}/><br />
              <label htmlFor="school_end_date_second" class="form-start-col-1">End date:</label>
              <input type="date" name='school_end_date_second' id='school_end_date_second' class="form-start-col-2" value={props.secondSchoolEndDate} onChange={(event) => props.setSecondSchoolEndDate(event.target.value)}/>
            </div>
          </div>
        </fieldset>
      </form>
      <button class="form-button pointer" onClick={props.handleViewClick}>View CV</button>
    </div>
  )
}

export default Cv_form;