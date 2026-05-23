import { useState } from "react"
import './ResetPassword.css'
import {  Eye, EyeOff } from "lucide-react"
import { toast } from "react-hot-toast"
function changePassword(){
    const [showPassword, setShowPassword]= useState(false)
    const [Password,setPassword]=useState("")
    const [newPassword, setNewPassword]=useState("")
    const [confirmPassword,setConfirmPassword]= useState("")
    const [showConfirmPassword,setShowConfirmPassword]=useState(false)
    const toggleVisibility=(e)=>{
        e.preventDefault()
        setShowPassword(!showPassword)
    }
    const toggleShowConfirmPassword=(e)=>{
        e.preventDefault()
        setShowConfirmPassword(!showConfirmPassword)
    }
    const displayStatusMessage=(e)=>{
        e.preventDefault()
       toast.success("Password changed successfully")
    }
    return(
        <>
            <form action="" onSubmit={displayStatusMessage}>
              <div>
                  <label htmlFor="" >Current password</label>
                <input type={showPassword? "text": "password"}
                    value={Password}
                    onChange={(e)=>setPassword(e.target.value)}
                />
                 <button onClick={toggleVisibility}>{showPassword? <EyeOff size={15}/>:<Eye size={15}/>}</button><br />

              </div>
               <div>
                  <label htmlFor="">New password</label>
                 <input type="password"
                 value={newPassword}
                 onChange={(e)=>setNewPassword(e.target.value)} /> <br />
               </div>
                 
                <div>   
                 <label htmlFor="">Old password</label>
                 <input type={showConfirmPassword? "text":"password"} 
                 value={confirmPassword}
                 onChange={(e)=>setConfirmPassword(e.target.value)} />
                 <button onClick={toggleShowConfirmPassword}>{showConfirmPassword? <EyeOff size={15}/>:<Eye size={15}/>}</button> <br />
                </div>
                 <input type="submit" />
                 
            </form>
        </>
    )
}

export default changePassword