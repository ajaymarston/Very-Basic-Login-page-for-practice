import {useState} from "react"
const Login = () => {
    const[usename,setusename]=useState("")
    const [pass,setpass]=useState("")
    const[login,setlogin] = useState(false)
    const loginButton=()=>{
        var username="john"
        var password="123@"
        if(username===usename && password===pass){
            setlogin(true)
        }
    }
    const handleuname=(event)=>{
        setusename(event.target.value)
    }
    const handlepass=(event)=>{
        setpass(event.target.value)
    }
     return(
         <> 
         <h1>Login</h1>
         {
            login?<h1>Login Successfully</h1>: <div>
                <input value= {usename} onChange={handleuname} placeholder="username" /><br/>
                <input value={pass} onChange={handlepass} placeholder="password" /> <br/>
                <button onClick={loginButton}>Login</button>
                </div>
         }
          </>
                 )
                 }
                 export default Login; 