import React, {useState} from "react"
import { useNavigate } from 'react-router-dom';
import firebaseApp from '../services/firebaseApp'
import { getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged} from 'firebase/auth';
import { useSharedState } from '../store';
import Button from '@mui/material/Button';
import {serverFetchData} from '../services/serverFetch'

const DEFAULT_COLOR ='#ffffa7';

const styles = {
  container:{
    display:'flex',
    alignItems:'center',
    flexDirection:'column',
    justifyContent:'center',
    color:DEFAULT_COLOR,
    fontSize:24,
    fontWeight:200,
    height:'100vh',
    minWidth:'100%',
    width:'100vw',
    background: 'radial-gradient(circle at top center, #1c1926 0%, var(--bg-primary) 70%)'
  },
  button: {
    color:DEFAULT_COLOR,
    border:'2px solid ' + DEFAULT_COLOR,
    fontWeight:900,
    padding:5
  },
  buttonSmall: {
    color:DEFAULT_COLOR,
    border:'1px solid ' + DEFAULT_COLOR,
    padding:1
  },
  input: {
    color:DEFAULT_COLOR,
    borderColor:DEFAULT_COLOR,
    backgroundColor:'transparent',
    fontSize:24,
    fontWeight:200,
    outline: 0,
    border:'none',
    borderBottom: '2px solid ' + DEFAULT_COLOR,
    '&:hover':{
      backgroundColor:'red'
    }
  },
  reset:{
    fontSize:10, 
  },
}

const FirebaseSignin = () => {
  const navigate = useNavigate()
  const [buttonColor, setButtonColor] = useState(DEFAULT_COLOR)
  const [credentials, setCredentials] = useState(undefined)
  const [uid, setUid] = useState()
  const [sharedState, setSharedState] = useSharedState()

  const auth = getAuth()

  const handleReply = reply => {
    const data = reply.status?reply:reply.data
    //alert('AppBar 0:' + JSON.stringify(result?result:'No result'))
    if (data.status !== 'OK') {
      navigate('/myProfile');
    } else {
        // alert('AppBar 1' + JSON.stringify(result))

        setSharedState(data.result)
        navigate('/calendar/' + data.result.region);
    } 
  }

  const handleSignin = e => {
    e.preventDefault()
    setButtonColor('blue')
    signInWithEmailAndPassword(auth, credentials.email, credentials.password)
    .then(userCredential => {
      // Signed in 
      const uid = userCredential.user.uid;
      setUid(uid)
      setButtonColor('green')
      const irl = '/getUser?email=' +  credentials.email
      serverFetchData(irl,  reply=>handleReply(reply))
    })
    .catch(error => {
      const errorCode = error.code;
      const errorMessage = error.message;
      setButtonColor('red')
      alert(error.message)
    });
  }  

  const handleSignout = ()=>{
    setUid(undefined)
    signOut(auth)       
    navigate('/home');
  }

  const handleResetPassword = () => {
    navigate('/resetPassword')
  }


  const handleChange = e =>setCredentials({...credentials, [e.target.name]:e.target.value})
  const inputStyle = styles.input
  const buttonStyle = styles.button
  const buttonStyleSmall = styles.buttonSmall
  return(
    uid===undefined?
      <>
        <div style={styles.container}>
            <form  onSubmit={handleSignin}>
                 <p/>  
                <label>
                Signin with email and password<p/>
                </label>
                <input style={styles.input} name='email' type='email' placeholder='Email' onChange={handleChange} />
                <p/>
                <input style={styles.input} name='password' type='password' placeholder='Password' onChange={handleChange} />
                <p/>
                <Button variant="outlined"  type="submit" style={styles.button}>
                  Signin     
                </Button>    
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <p/>      
                <div style={{fontSize:14}}>Click on this button to reset your password&nbsp;&nbsp; 
                  <Button variant='outlined' style={styles.buttonSmall} size='small' onClick={handleResetPassword}>
                    Reset Password
                  </Button>
                </div>
            </form>
        </div>
      </>
    :
        <div style={styles.container}>
          <h4>You are signed in</h4>
          <Button style={buttonStyle} variant="outlined" onClick={() => handleSignout()}>
              Signout
          </Button>          
        </div>
      
  )
}  
 

export default FirebaseSignin