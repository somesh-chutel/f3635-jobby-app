import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import "./index.css";

const Login = () => {

  const [allvalues,setValues] = useState({
    username : "",
    password : "",
    errorMsg : ""
  });

  let token = Cookies.get("myToken");

  console.log( token );

  useEffect(()=>{

      if( token !== undefined ){

          navigate("/");
      }

  },[]);

  const navigate = useNavigate();

  const onSubmitUserDetails = async(e)=>{
      e.preventDefault();
      const api = "https://apis.ccbp.in/login"; 

      const userDetails = {
        username : allvalues.username,
        password : allvalues.password
      }

      const options = {
        method : "Post",
        body : JSON.stringify(userDetails)
      }


      try {

        const response =  await fetch( api , options ); 

        const data = await response.json(); 

        if( response.ok === true ){

          setValues({...allvalues,errorMsg : ""});

          Cookies.set("myToken",data.jwt_token);

          navigate("/");
        }
        else{

          setValues({...allvalues,errorMsg : data.error_msg});

        }
        
      } catch (error) {

        console.log( error );
      }


  }


  return (
    <div className="login-cont">
      <form className="w-50 p-3 border border-danger" onSubmit={onSubmitUserDetails}>
        <div className="form-group">
          <label htmlFor="exampleInputEmail1">Username</label>
          <input
            type="text"
            className="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
            onChange={(e)=>{setValues({...allvalues,username : e.target.value})}}
          />
          <small id="emailHelp" className="form-text text-muted">
            We'll never share your username with anyone else.
          </small>
        </div>
        <div className="form-group">
          <label htmlFor="exampleInputPassword1">Password</label>
          <input
            type="password"
            className="form-control"
            id="exampleInputPassword1"
            onChange={(e)=>{setValues({...allvalues,password : e.target.value})}}
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
        <p className="text-danger mt-2">{allvalues.errorMsg}</p>
      </form>
    </div>
  );
};

export default Login;
