import React, {useContext} from "react"
import { getAuth, signOut, onAuthStateChanged} from 'firebase/auth';
import {Redirect} from "react-router"
import {AuthContext} from "login/FirebaseAuth"
import Button from '@material-ui/core/Button';

const DEFAULT_COLOR = '#ffffa7'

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
}


const FirebaseSignout = props => {
    const auth = getAuth()
    useEffect(()=>onAuthStateChanged(auth, user => {
          setUid(user.uid)
      }), [])
    const handleClick = () => {
        signOut(auth)
    }    
    const {user} = useContext(AuthContext)
    return(
        user===null?
            <Redirect to="/firebaseSignin" />
        :
            <div style={styles.container}>
                <h1>Firebase Signout</h1>
                <Button type="submit" variant="outlined"  size='small' style={styles.button}>
                        Signout     
                </Button>    
            </div>    
    )
}


export default FirebaseSignout