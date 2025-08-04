import { useEffect, useState } from 'react';
import Header from '../header';
import DisplayAllJobs from '../displayAllJobs';
import FilterSection from '../filterSection';
import Cookies from 'js-cookie';
import './index.css'; 


const Jobs = ()=>{

    const [allValues,setValues] = useState({
        jobsArr : [],
        empType : [],
        minPakage : "",
        userInput : ""
    });

    const token = Cookies.get("myToken");

    useEffect(()=>{

        const fetchJobs = async ()=>{

            const {empType,userInput,minPakage} = allValues;

            console.log( empType );

            const api = `https://apis.ccbp.in/jobs?employment_type=${empType}&minimum_package=${minPakage}&search=${userInput}`;

            const options = {
                method : "Get",
                headers : {
                    Authorization : `Bearer ${token}`
                }
            }

            try {

                const response = await fetch(api,options); 

                const data = await response.json(); 

                if( response.ok ){

                    setValues({...allValues,jobsArr : data.jobs});
                }
                else{

                }
                
            } catch (error) {
                
                console.log( error );
            }

        }


        fetchJobs();

    },[allValues.userInput,allValues.empType]);

    const onSearchJobs = (e)=>{

       if( e.key === "Enter" ){

            setValues({...allValues,userInput : e.target.value});
       }
    }

    const onChangeEmpType = (value,isChecked)=>{

        if( isChecked ){
            //add to arr

            setValues({...allValues,empType :[...allValues.empType,value]});

        }
        else{
            // remove from arr

            setValues({...allValues,empType : allValues.empType.filter(e=> e !== value )});
        }
    }

    return (

        <>
            <Header/>

            <div className='p-3 w-100'>
                <input onKeyUp={onSearchJobs} type="text" className='form-control w-50 mx-auto' placeholder='Serach your jobs'/>
            </div>

            <div className='container'>

                    <div className='row'>

                                <div className='col-4'>
                                    <FilterSection onChangeEmpType = {onChangeEmpType}/>
                                </div>
                                <div className='col-8'>
                                    <ul style={{listStyle:"none"}} className='p-3'>
                                        {
                                            allValues.jobsArr.map( e => <DisplayAllJobs key = {e.id} jobsItems = {e}/>)
                                        }
                                    </ul>
                                </div>
                    </div>

            </div>
           
        
        </>

    )
} 



export default Jobs;