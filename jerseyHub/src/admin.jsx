import React from 'react';
import {BrowserRouter as Router, Routes, Route, Link} from 'react-router-dom';
import Dashboard from './dashboard';
import Upload from './upload'
import Orders from './orders'
import ResetPassword from './ResetPassword';
import './admin.css'
import { Toaster } from 'react-hot-toast';

function admin() {
    return (
        <>
           <div className='container'>
            <Toaster />
                 <Router>
                <div className='nav_bar'>
                    <div>
                        <Link to='/'>Dashboard</Link>
                    </div>
                    <div>
                        <Link to='/upload'>Collections </Link>
                    </div>
                    <div>
                        <Link to='/orders'>Orders</Link>
                    </div>
                    <div>
                        <Link to='/Password'>Reset password</Link>
                    </div>  
                </div>
                <div main_div>
                    <Routes>
                        <Route path='/' element={<Dashboard />} />
                        <Route path='/upload' element={<Upload/>}/>
                        <Route path='/orders' element={<Orders/>}/>
                        <Route path='Password' element ={<ResetPassword/>}/>
                    </Routes>
                </div>
               
            </Router>  
           </div>
        </>
    );
}

export default admin;