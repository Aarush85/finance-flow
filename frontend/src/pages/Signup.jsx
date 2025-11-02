import { useState } from "react"
import { BottomWarning } from "../components/BottomWarning"
import { Button } from "../components/Button"
import {Heading} from "../components/Heading"
import { InputBox } from "../components/InputBox"
import { SubHeading } from "../components/SubHeading"
import { useNavigate } from "react-router-dom"
import axios from "axios"
const backendURL = import.meta.env.VITE_BACKEND_URL;


export function Signup(){
    const [Name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const navigate = useNavigate();

    return <div className="h-screen w-screen bg-gray-300 flex justify-center">
        <div className="flex flex-col justify-center">
            <div className="bg-white h-max w-84 rounded-lg text-center px-4 py-2">
                <Heading label= "Sign Up"/>
                <SubHeading label = "Enter your information to create an account"/>
                <InputBox label = "Name" placeholder="John Doe" onChange= {e => setName(e.target.value)}/>
                <InputBox label = "Email" placeholder="johndoe@gmail.com" onChange={e => setEmail(e.target.value)}/>
                <InputBox label = "Password" placeholder="123456" onChange={e => setPassword(e.target.value)}/>;
                <Button label = "Sign up" onClick={async ()=> {
                    const response = await axios.post(`${backendURL}/user/signup`, {
                        Name,
                        email,
                        password
                    })

                    const token = response.data.token;

                    localStorage.setItem('token', token);
                    navigate("/dashboard");
                }}/>
                <BottomWarning label1={"Already have an account?"} label2={"Sign in"} onClick={() => navigate("/signin")}/>
            </div>
        </div>
    </div>
}