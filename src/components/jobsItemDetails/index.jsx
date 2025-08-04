import { useParams } from 'react-router-dom';
import Cookies from 'js-cookie';
import './index.css'; 
import { useEffect } from 'react';

const JobsItemDetails = ()=>{

    const {id} = useParams();

    const token = Cookies.get("myToken");

    useEffect(()=>{

        const fetchJobsDetails = async()=>{

            const api = `https://apis.ccbp.in/jobs/${id}`;

            const options = {

                method : "Get",
                headers : {
                    Authorization : `Bearer ${token}`
                }
            }

            try {

                const response = await fetch(api,options);

                const data = await response.json(); 

                console.log( data );
                
            } catch (error) {
                console.log(error)
            }

        }

        fetchJobsDetails();


    },[]);

    return <h1>Jobs Items Details : {id}</h1>
}


export default JobsItemDetails;