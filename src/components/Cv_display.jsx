import '../component_styles/cv_display_styles.css'

function Cv_display({name}) {
  return(
    <div class="cv_display">
      <p>Name: {name}</p>
      <p>Address:</p>
      <p>Email:</p>
      <p>Phone:</p>
    </div>
  )
}

export default Cv_display;