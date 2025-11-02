import { useNavigate } from "react-router-dom"


export function BottomWarning({label1, label2, onClick}){

    return <div className="flex justify-center mt-3">
        <div className="text-slate-950 pr-1">
            {label1}
        </div>
        <button className="text-slate-950 underline cursor-pointer" onClick={onClick}> 
            {label2}
        </button>
    </div>
}