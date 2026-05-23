import { useState } from "react";
import './dashboard.css'
function dashboard() {
    const [totalRevenue, setTotalRevenue]=useState("50,000");
    const [totalUnattendedOrders, setTotalUnattendedOrders]= useState("50,000")
    const [attendedOrders, setAttendedOrders] = useState("50,000")
    return (
        <>
            <div className="dashboard">
                <div>
                    <p> <strong>Store overview</strong> <br /> Manage jersey collections and track purchases</p>
                </div>
                <div className="analysis_container">
                    <div className="analysis_div total_revenue" >
                        <p>
                            <strong>Total revenue</strong> <br />
                            {totalRevenue}
                        </p>
                    </div>
                    <div className="analysis_div Unattended_orders">
                        <p>
                            <strong>Unattended orders</strong> <br />
                            {totalUnattendedOrders}
                        </p>
                    </div>
                    <div className="analysis_div attended_orders">
                        <p>
                            <strong>Attended orders</strong> <br />
                            {attendedOrders}
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default dashboard;