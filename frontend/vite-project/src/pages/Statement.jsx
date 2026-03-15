import { useEffect, useState } from "react"
import axios from "axios"

const Statement = () => {
    const [transactions, setTransactions] = useSate([])

    const token = localStorage.getItem("token")

    useEffect(()=> {

        axios.get("http://localhost:5000/api/account/statement",{

            headers:{
                Authorization:`Bearer ${token}`
            }

        }).then(res=>setTransactions(res.data))
    },[])

    return(
        <div>
            <h2> Account Statement </h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Type</th>
                        <th>Amount</th>
                        </tr>
                        </thead>
                        <tbody>

                            {transactions.map(tx=>(<tr key={tx.id}>
                                <td>{new Date(tx.created_at).toLocaleDateString()}
                                    </td>

                                    <td style={{
                                        color:tx.transaction_type==="credit" ? "green": "red"
                                    }}>
                                        {tx.transaction_type}
                                    </td>
                                    <td>₹{tx.amount}</td>
                                    </tr>

                            ))}
                            </tbody>
                            </table>
                            </div>
    )

    
}

export default Statement