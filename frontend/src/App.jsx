import { useState, useEffect } from 'react'
import './App.css'
import { Dashboard } from './pages/Dashboard'
import { ExpensesPage } from './pages/ExpensesPage'
import { IncomesPage } from './pages/IncomesPage'
import {BrowserRouter, Routes, Route, useNavigate} from "react-router-dom"
import { AddExpensePage } from './pages/AddExpensePage'
import { UpdateExpensePage } from './pages/UpdateExpensePage'
import { AddIncomePage } from './pages/AddIncomePage'
import BarChart from './components/BarChart'
import Chatbot from './components/Chatbot'
import { Signin } from './pages/Signin'
import { Signup } from './pages/Signup'
import axios from 'axios'
const backendURL = import.meta.env.VITE_BACKEND_URL;

function App() {

  return (
    <>
        <BrowserRouter>
          <Routes>
            <Route path = "/" element = {<Redirect/>}/>
            <Route path = "/signin" element = {<Signin/>}/>
            <Route path = "/signup" element = {<Signup/>}/>
            <Route path = "/dashboard" element = {<Dashboard/>}/>
            <Route path = "/expenses" element = {<ExpensesPage/>}/>
            <Route path = "/incomes" element = {<IncomesPage/>}/>
            <Route path = "/addExpense" element= {<AddExpensePage/>}/>
            <Route path = "/addIncome" element= {<AddIncomePage/>}/>
            <Route path='/updateExpense' element= {<UpdateExpensePage/>}/>
            <Route path='/bar' element= {<BarChart/>}/>
            <Route path='/chatbot' element= {<Chatbot/>}/>

          </Routes>
        </BrowserRouter>
    </>
  )
}


function Redirect(){
  const navigate = useNavigate();

  useEffect(()=>{
      const checkAuth = async () => {
        const response = await axios(`${backendURL}/user/me`, {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token")
          }
        })

        const loggedIn = response.data.loggedIn;

        if(loggedIn === 'Yes') return navigate("/dashboard");
        else return navigate("/signin");

      }

      checkAuth();
  }, [])

  return <div>
    Loading...
  </div>
}

export default App
