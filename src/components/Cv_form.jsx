import '../component_styles/cv_form_styles.css'

function Cv_form({name, setName}) {
  return (
    <div class="cv_form">
      <form action="">
        <fieldset>
          <legend>Personal</legend>
          <div class="form-personal">
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" name="name" class="form-start-col-2" value={name} onChange={(event) => setName(event.target.value)}/><br />
            <label htmlFor="address" class="form-start-col-1">Address:</label>
            <input type="text" id="address" name="address" class="form-start-col-2"/><br />
            <label htmlFor="email" class="form-start-col-1">Email:</label>
            <input type="email" id="email" name="email" class="form-start-col-2"/><br />
            <label htmlFor="phone" class="form-start-col-1">Phone:</label>
            <input type="number" id="phone" name="phone" class="form-start-col-2"/><br />
            <label htmlFor="personal_description" class="form-start-col-1">Self summary:</label>
            <input type="text" name='personal_description' id='personal_description' class="form-start-col-2"/>
          </div>
        </fieldset>
        <fieldset>
          <div class="form-experience">
            <legend>Experience:</legend>
            <label htmlFor="qualification_name" class="form-start-col-1">Workplace name:</label>
            <input type="text" name="qualificaiton_name" id="qualification_name" class="form-start-col-2"/><br />
            <label htmlFor="job_title" class="form-start-col-1">Job title:</label>
            <input type="text" name='job_title' id='job_title' class="form-start-col-2"/><br />
            <label htmlFor="job_start_date" class="form-start-col-1">Work start date:</label>
            <input type="text" name='job_start_date' id='job_start_date' class="form-start-col-2"/><br />
            <label htmlFor="job_end_date" class="form-start-col-1">Work end date:</label>
            <input type="text" name='job_end_date' id='job_end_date' class="form-start-col-2"/><br />
          </div>
        </fieldset>
        <fieldset>
          <legend>Education:</legend>
          <div class="form-education">
            <label htmlFor="name_of_school" class="form-start-col-1">School name:</label>
            <input type="text" name='name_of_school' id='name_of_school' class="form-start-col-2"/><br />
            <label htmlFor="school_start_date" class="form-start-col-1">Start date:</label>
            <input type="date" name='school_start_date' id='school_start_date' class="form-start-col-2"/><br />
            <label htmlFor="school_end_date" class="form-start-col-1">End date:</label>
            <input type="date" name='school_end_date' id='school_end_date' class="form-start-col-2"/><br />
          </div>
        </fieldset>
      </form>
    </div>
    
  )
}

export default Cv_form;