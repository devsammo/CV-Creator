import '../component_styles/navbar_styles.css'

function Navbar({ handleEditClick, handleViewClick }) {
  return(
    <nav>
      <ul>
        <li><a href="">CV Creator</a></li>
        <li><button onClick={ handleEditClick } className='pointer'>Edit</button></li>
        <li><button onClick={ handleViewClick } className='pointer'>View</button></li>
      </ul>
    </nav>
  )
}

export default Navbar;