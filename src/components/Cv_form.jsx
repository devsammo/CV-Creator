import '../component_styles/cv_form_styles.css'

function Cv_form() {
  return (
    <div class="cv_form">
      <form action="">
        <fieldset>
          <legend>Personal</legend>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name"/><br />
          <label for="address">Address:</label>
          <input type="text" id="address" name="address" /><br />
          <label for="email">Email:</label>
          <input type="text" id="email" name="email"/><br />
          <label htmlFor="phone">Phone:</label>
          <input type="number" id="phone" name="phone" />
        </fieldset>
        <fieldset>
          <legend>Qualifications:</legend>
          <label htmlFor="qualification_name">Qualification name:</label>
          <input type="text" name="qualificaiton_name" id="qualification_name" /><br />
        </fieldset>
        <fieldset>
          <legend>Experience:</legend>
        </fieldset>
      </form>
    </div>
    
  )
}

export default Cv_form;