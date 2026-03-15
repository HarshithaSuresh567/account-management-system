import { useEffect, useState } from "react"
import axios from "axios"

const SendMoney = () => {
    const [users, setUsers] = useState([])
    const [receiverId, setReceiverId] = useState("")
    const [amount,setAmount] = useState("")

    const token = localStorage.getItem("token")

    useEffect(()=> {
        axios.get("http://localhost:500/api/account/users",{
            headers:{
                Authorization:`Bearer ${token}`
            }
        
        }).then(res=>setUsers(res.data))
    },[])

    const sendMoney = async () => {
        await
        axios.post("http://localhost:5000/api/account/transfer",{
            receiverId,
            amount
        },{
            headers:{
                Authorization:`Bearer ${token}`
            }
        })

        alert("Tranfer successful")
    }
    return (
        <div>
            <h2> Send Money</h2>

            <select onChange={(e)=>setReceiverID(e.target.value)}>

                <option> Select User </option>
                {users.map(user=>(
                    <option key={user.id}
                    value={user.id}>
                        {user.name}
                    </option>
                ))}
                </select>

                <input placeholder="Amount"onChange={(e)=>setAmount(e.target.value)} />

                <button onClick={sendMoney}>Send</button>

                </div>
    )
}
export default SendMoney
