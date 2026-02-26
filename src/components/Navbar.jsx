import '../component_styles/navbar_styles.css'

function Navbar({ handleClick }) {
  return(
    <nav>
      <ul>
        <li><a href="">CV Creator</a></li>
        <li><button onClick={ handleClick }>Edit</button></li>
        <li><button onClick={ handleClick }>View</button></li>
      </ul>
    </nav>
  )
}

export default Navbar;