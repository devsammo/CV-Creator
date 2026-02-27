import '../component_styles/navbar_styles.css'

function Navbar({ handleEditClick, handleViewClick }) {
  return(
    <nav>
      <ul>
        <li><a href="">CV Creator</a></li>
        <li><button onClick={ handleEditClick }>Edit</button></li>
        <li><button onClick={ handleViewClick }>View</button></li>
      </ul>
    </nav>
  )
}

export default Navbar;