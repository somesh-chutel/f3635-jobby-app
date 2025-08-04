import Header from '../header';
import {Link} from 'react-router-dom';
import './index.css'; 


const Home = ()=> {

    return (
        <>
        <Header/>
        <br />
        <div style={{height:"80vh"}} className='w-100 d-flex flex-column justify-content-center align-items-center'>
        <h1 style={{color:"red"}}> Welcome to Our Application You can search jobs here </h1>
        <br /><br />
        <Link to = "/jobs" className='btn btn-info'>Find Jobs</Link>

        </div>
        
        </>

    )
}



export default Home;