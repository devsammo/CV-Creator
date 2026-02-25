function Cv_form() {
  return (
    <div class="cv_form">
      <form action="#">
        <label htmlFor="name">Name:</label>
        <input type="text" id="name" name="name"/><br />
        <label for="address">Address:</label>
        <input type="text" id="address" name="address" /><br />
        <label for="email">Email:</label>
        <input type="text" id="email" name="email"/>
      </form>
    </div>
    
  )
}

export default Cv_form;