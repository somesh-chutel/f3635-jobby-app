import { Link } from 'react-router-dom';
import './index.css'; 

const Header = ()=>{


    return (

        <nav className='d-flex justify-content-between p-3'>

            <Link to = "/" className='text-danger'>Jobby App</Link>

            <ul style={{listStyle : "none"}} className='d-flex'>
                <li className='mr-3'>
                    <Link to = "/">Home</Link>
                </li>

                <li>
                    <Link to = "/jobs">Jobs</Link>
                </li>
            </ul>

            <Link  className='btn btn-primary'>Logout</Link>
        </nav>

    )
}

export default Header;