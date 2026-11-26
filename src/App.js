import React from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SharedStateProvider} from './store';
import Calendar from "./pages/Calendar";
import AllCalendars from "./pages/AllCalendars";
import HomeOld from "./pages/HomeOld";
import Home from "./pages/Home";
import MyProfile from "./pages/MyProfile";
import Usage from "./pages/Usage";
import Privacy from "./pages/Privacy";
import Service from "./pages/Service";
import Registration from "./pages/Registration";
import CancelRegistration from './pages/CancelRegistration'
import Shoe from "./pages/Shoe";
import Add from "./pages/Add";
import EditDj from "./pages/EditDj";
import Djs from "./pages/Djs";
import Quill from "./pages/Quill"
import PrivateLessons from "./pages/PrivateLessons";
import Update from "./pages/Update";
import Copy from "./pages/Copy";
import Camera from "./pages/Camera";
import UpdateUser from './pages/UpdateUser'
import AppBar from './components/AppBar'
import ListRegistration  from "./pages/ListRegistration";
import FirebaseAuth from './login/FirebaseAuth'
import FirebaseSignin from './login/FirebaseSignin';
import FirebaseSignup from './login/FirebaseSignup';
import FirebaseResetPassword from './login/FirebaseResetPassword';
import {COLORS} from './services/const'

import 'bulma/css/bulma.min.css';
import "./App.css"

const styles = {
    main: {
      position:'relative',
      width:'100vw',
      paddingTop:56,
      marginLeft:'auto',
      marginRight:'auto',
      textAlign:'left',
    },

    button: color => ({
        color,
        borderColor:color,
        backgroundColor:'transparent'
    }),
    notFound:{
        width:'100%', 
        textAlign:'center', 
        color:COLORS.BLACK
    }

}

const RedirectTo = props =>  {
    window.location.replace(props.url);
    return null;
}


const StringifyJSON = json => <h4>{JSON.stringify(json)}</h4>

export default function App() {
        return (
        <div className='App content'>
        <BrowserRouter> 
           <SharedStateProvider>
           <FirebaseAuth>
           <AppBar />
            <main style={styles.main}>
            <Routes>
                {process.env.REACT_APP_ENVIRONMENT==='pl'?
                    <>
                        <Route path="/" element={<PrivateLessons />} />
                        <Route path="/home" element={<PrivateLessons />} />
                    </>
                :    
                    <>
                        <Route path="/" element={<Home />} />
                        <Route path="home" element={<Home />} />
                        <Route path="calendars" element={<AllCalendars />} />
                        <Route path="denmark" element={<RedirectTo url='https://www.brownbearsw.com/cal/tangodk_mil_kbh' />} />
                        <Route path="fortuna" element={<RedirectTo url='https://www.tangofortuna.com/' />} />
                        <Route path="tangorama" element={<RedirectTo url='https://www.tangorama.se/kalendar' />} />
                        <Route path="halmstad" element={<RedirectTo url='http://www.tangoexperimental.com/sv-SE' />} />
                        <Route path="got" element={<RedirectTo url={"https://teamup.com/ks863ac26a05ed5d28"} />} />
                    </>
                }    
                <Route path="/calendar/:calendarName" element={<Calendar />} />
                <Route path="/calendar/:calendarName/:calendarType" element={<Calendar />} />
                <Route path="/calendar/:calendarName/:calendarType/:calendarEmail" element={<Calendar />} />
            
                <Route path="myProfile" element={<MyProfile />} />
                <Route path="usage" element={<Usage />} />
                <Route path="privacy" element={<Privacy/>} />
                <Route path="service" element={<Service />} />
                <Route path="add" element={<Add />} />
                <Route path="add/:calendarType" element={<Add />} />
                <Route path="djs" element={<Djs />} />
                <Route path="privateLessons" element={<PrivateLessons />} />
                <Route path="update" element={<Update />} />
                <Route path="copy" element={<Copy />} />
                <Route path="shoe" element={<Shoe />} />
                <Route path="editDj" element={<EditDj />} /> 
                <Route path="camera" element={<Camera />} />
                <Route path="registration" element={<Registration />} />
                <Route path="cancelRegistration/:token" element={<CancelRegistration />} />
                <Route path="updateUser" element={<UpdateUser  />} />
                <Route path="listRegistration" element={<ListRegistration />} />
                <Route path="signin" element={<FirebaseSignin />} />
                <Route path="signup" element={<FirebaseSignup />} />
                <Route path="resetPassword" element={<FirebaseResetPassword />} />
                <Route path="quill" element={<Quill />} />
                <Route
                    path="*"
                    element={
                    <div style={styles.notFound}>
                        <h2>Page not found</h2>
                    </div>
                    }
                />
                </Routes>
                </main>
           </FirebaseAuth>
           </SharedStateProvider>
        </BrowserRouter>
        </div>    
    );
  }
  
