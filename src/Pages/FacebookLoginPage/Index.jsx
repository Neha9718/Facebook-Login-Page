import React from "react";
import Input from "../../Components/Input/Index";
import Button from "../../Components/Buttons/Button";


const FacebookLoginPage = () => {

  const handleClick =() =>{
   alert("clicked submit button");
  }
  return (
    <>

    <div className="h-screen bg-blue-50 flex justify-center items-center flex-wrap ">
      <div className="w-full md:w-1/2 lg:w-1/3 p-6">
             <img src="./facebook-logo.png" alt="" className="w-80"/>
             <h2 className="text-xl font-normal text-gray-700">Facebook helps you connect and share with the people in your life.</h2>
      </div>

        <div className="w-full md:w-1/2 lg:w-1/3 p-4 text-center ">
          <div className="w-full max-w-sm bg-white p-4 rounded-md shadow-md  flex justify-center items-center ">
            <form action="" >
             <Input
              id="email"
              name="email"
              type="email"
              placeholder="Email or phone number"
              
            />
             <Input
              id="Password"
              name="password"
              type="password"
              placeholder="Password"
             
            />
             <Button color="blue" name="Log in" onClick={handleClick}    />
              <div className="text-center mt-4">
                <a href="#" className="text-sm text-blue-600 hover:underline"> Forgot Account?</a> 
               </div>
                  <hr className="my-6 border-gray-400" />
                  <Button color="green" name="Create New Account" onClick={handleClick}   />
                  <div className="text-sm mt-6 text-center font-normal"><b>Create a Page</b>  for a celebrity , Brand or Buisness.</div>
            </form>
           
          </div>
              
        </div>
     

    </div>
      
     
    </>
  );
};

export default FacebookLoginPage;
