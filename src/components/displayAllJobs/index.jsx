import { FaStar,FaBriefcase  } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import './index.css'; 
import { Link } from "react-router-dom";


const DisplayAllJobs = (props)=>{

    const {jobsItems} = props;

    return (

        <Link to = {`/jobs/${jobsItems.id}`}>
                    <li className='w-100 border border-danger mb-3 rounded p-3'>

                <div className='d-flex'>
                    <img src={jobsItems.company_logo_url} width="70px" />

                    <div className="ml-3">
                        <h3>{jobsItems.title}</h3>
                        <FaStar className="text-warning mr-2"/>
                        <span>{jobsItems.rating}</span>
                    </div>
                </div>
                <br />
                <div className="d-flex justify-content-between">
                        <div>
                                <FaLocationDot/>
                                <span className="ml-1 mr-3">{jobsItems.location}</span>
                                <FaBriefcase className="mr-1"/>
                                <span >{jobsItems.employment_type}</span>
                        </div>
                        <h4>{jobsItems.package_per_annum}</h4>
                    </div>

                    <hr />
                    <h4>Description</h4>

                    <p>{jobsItems.job_description}</p>

        </li>
        
        </Link>

    )
}


export default DisplayAllJobs;