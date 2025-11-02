import { useState } from "react";
import { Button } from "../components/Button";
import { InputBox } from "../components/InputBox";
import { NavBar } from "../components/NavBar";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import rent from "../assets/rent.png"
import cofee from "../assets/cofee.svg"
import popcorn from "../assets/popcorn.png"
import foldedMap from "../assets/foldedmap.jpg"
import restaurant from "../assets/restaurant.jpg"
import cart from "../assets/shoppingcart.jpg";
const backendURL = import.meta.env.VITE_BACKEND_URL;


export function AddExpensePage() {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [category, setCategory] = useState("Select a category");
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const navigate = useNavigate();

    return <div className="">
        <NavBar />
        <div className="bg-slate-200 h-screen">
            <div className="flex flex-col justify-center items-center pt-20">
                <div className="bg-white h-max w-84 rounded-lg text-center px-5 p-2 pt-6 pb-4 shadow-lg">
                    <div className="font-semibold text-3xl  pb-5">Add New Expense</div>

                    <InputBox label={"Title"} placeholder={"Enter the title"} onChange={(e)=> setTitle(e.target.value)} />
                    {/* <InputBox label={"Category"} placeholder={"Enter the category"} /> */}

                    <div >
                        <div className="text-left font-medium text-lg py-2">
                            Category
                        </div >
                        <div className="flex  justify-between rounded-md w-full h-8 border border-gray-300 px-2 py-1 cursor-pointer hover:bg-gray-200" onClick={() => setDropdownOpen(!dropdownOpen)}>
                            <button className="" >{category}
                            </button>
                            <span className="material-symbols-outlined focus:outline-none">
                                keyboard_arrow_down
                            </span>

                        </div>

                        {dropdownOpen && (
                            <div className="absolute w-74 justify-center bg-white rounded-lg overflow-auto shadow-lg border border-gray-300 mt-1">
                                <div className="hover:bg-gray-200 cursor-pointer flex" onClick={(e) => {setCategory("Travel"); setDropdownOpen(!dropdownOpen)}}>
                                        <img src={foldedMap} alt="" className="h-7 w-6 mr-15 ml-10" />
                                    Travel</div>
                                <div className="hover:bg-gray-200 cursor-pointer" onClick={(e) => {setCategory("Restaurant"); setDropdownOpen(!dropdownOpen)}}>Restaurant</div>
                                <div className="hover:bg-gray-200 cursor-pointer" onClick={(e) => {setCategory("Groceries"); setDropdownOpen(!dropdownOpen)}}>Groceries</div>
                                <div className="hover:bg-gray-200 cursor-pointer" onClick={(e) => {setCategory("Rent"); setDropdownOpen(!dropdownOpen)}}>Rent</div>
                                <div className="hover:bg-gray-200 cursor-pointer" onClick={(e) => {setCategory("Coffee"); setDropdownOpen(!dropdownOpen)}}>Coffee</div>
                                <div className="hover:bg-gray-200 cursor-pointer" onClick={(e) => {setCategory("Streaming"); setDropdownOpen(!dropdownOpen)}}>Streaming</div>
                                <div className="hover:bg-gray-200 cursor-pointer" onClick={(e) => {setCategory("Car"); setDropdownOpen(!dropdownOpen)}}>Car</div>
                            </div>
                        )}
                    </div>

                    <div >
                        <div className="text-left font-medium text-lg py-2">
                            Date
                        </div>
                        <input type="date" className="rounded-md w-full border border-gray-300 placeholder:font-medium placeholder:text-gray-300 px-2 py-1" placeholder={"Select the date"} onChange={(e) => setDate(e.target.value)}/>
                    </div>

                    <InputBox label={"Amount"} placeholder={"Enter the amount"} onChange={(e) => setAmount((parseInt)(e.target.value))}/>

                    <Button label={"Add"} onClick={async ()=> {
                        await axios.post(`${backendURL}/expense/add`, {
                            title, category, date, amount
                        }, {
                            headers: {
                                // Authorization: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2ODY1NDhmOGFiODU2MjkyZDM3MDQ3ZTYiLCJpYXQiOjE3NTE0NjgyODB9.6mzoLB11EB8oi370dpJbyfaM39KrsMx0SBIDZUkwFwg"
                                Authorization: "Bearer" + localStorage.getItem('token')
                            }
                        })

                        alert("New expense added succefully");
                        navigate("/expenses");

                    }}/>
                </div>
            </div>
        </div>
    </div>
}