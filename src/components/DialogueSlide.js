import * as React from 'react';
import {useContext, useState, useEffect} from 'react';
import {AuthContext} from "../login/FirebaseAuth"
import {serverFetchData} from '../services/serverFetch'
import {CALENDAR_TYPE} from '../services/const'
import {serverPost} from '../services/serverPost'
import { useNavigate } from "react-router-dom";
import {ADMINISTRATORS, MAX_LIMIT_UNSET, CALENDAR} from '../services/const'
import { useSharedState } from '../store';
import ViewRegistrationSimple from './ViewRegistrationSimple'
import moment from 'moment'


import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
  Slide,
} from '@mui/material';


import dayjs from 'dayjs';
import 'dayjs/locale/sv';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import PersonAddDisabledRoundedIcon from '@mui/icons-material/PersonAddDisabled';

import {
  AccessTimeRounded as TimeIcon,
  CalendarTodayRounded as CalendarIcon,
  CloseRounded as CloseIcon,
  ContentCopyRounded as ContentCopyIcon,
  DeleteRounded as DeleteIcon,
  DeleteSweepRounded as DeleteSweepIcon,
  EditRounded as EditIcon,
  PeopleAltRounded as PeopleAltIcon,
  PersonAddAlt1Rounded as PersonAddIcon,
  PersonAddDisabledRounded as PersonRemoveIcon,
} from '@mui/icons-material';

dayjs.locale('sv')

const styles = {
  textarea:{
    backgroundColor:'transparent',
    padding:0,
    margin:0, 
    whiteSpace: 'pre-wrap',       
    wordWrap: 'break-word',
  },

  rte:{
    maxWidth:'98vw', 
    fontWeight:700
  }
}

/*
const renderDescription = (description, type, handleClose) => {
  return(
    type==='rte'?
       <div style={styles.rte} dangerouslySetInnerHTML={{__html: description}} onClick={handleClose} />
    :type==='textarea'?
      <pre className = 'is-family-primary' style={styles[type]} onClick={handleClose} >{description}</pre>
    :<div style={styles['textarea']} onClick={handleClose} >{description}</div>
  )
}
*/

// DialogSlide
export default props => {
  const {open, setOpen, event} = props
  const calendarType = props?.calendarType?props.calendarType:CALENDAR_TYPE.REGULAR
  const [sharedState, setSharedState] = useSharedState()
  const forceReloadCount = sharedState.forceReloadCount?sharedState.forceReloadCount:0
  const navigate = useNavigate();
  const handleClose = () => setOpen(false)
  const eventId = event.eventId??'Missing'
  const eventIdExtended = event.eventId + event.startDate
  const organizerEmail = event.email
  const maxLimit = event.maxLimit?event.maxLimit:MAX_LIMIT_UNSET
  const title = event.title
  const dateRangeTime = event.dateRangeTime
  const tblCalendar = CALENDAR[calendarType].TBL_CALENDAR
  const tblRegistration = CALENDAR[calendarType].TBL_REGISTRATION
  const ava = event.ava
  const {user} = useContext(AuthContext)
  const signinEmail = user?.email?user.email:undefined
  const isFull =
    event?.maxLimit &&
    event.maxLimit !== MAX_LIMIT_UNSET &&
    (event?.registeredCount ?? 0) >= event.maxLimit;
  const [showRegistrations, setShowRegistrations] = useState(false);

  const handleUpdate = e => {
    e.preventDefault(); 
    // alert('Update:' + JSON.stringify(ev))
    const ev = event
    
    const obj = {
      state: { 
          id:ev.id,
          email:ev.email,
          private:ev.private,
          eventId:ev.eventId, 
          title:ev.title, 
          company:ev.company, 
          description:ev.description, 
          location:ev.location, 
          startDate:ev.startDate, 
          startDateTime:ev.start, 
          endDateTime:ev.end,
          region:ev.region,
          country:ev.country,
          city:ev.city,
          startTime:ev.start.substring(11,16),
          endTime:ev.end.substring(11,16),
          authLevel:ev.authLevel,
          facebookEventLink:ev.facebookEventLink,
          facebookEventId:ev.facebookEventId,
          hideLocationAndTime:ev.hideLocationAndTime==1?1:0, 
          useRegistrationButton:ev.useRegistrationButton==1?1:0,
          color:ev.color,
          maxLimit:ev.maxLimit,
          calendarType,
      }
    }

    navigate('/update', obj)
  }



  const handleCopy = e => {
      e.preventDefault(); 
      const ev = event
      const obj = {
        state: {
          id:ev.id,
          email:ev.email,
          private:ev.private,
          eventId:ev.eventId, 
          title:ev.title, 
          company:ev.company, 
          description:ev.description, 
          location:ev.location, 
          region:ev.region,
          country:ev.country,
          city:ev.city,
          // startDate:ev.startDate, 
          // startDateTime:ev.start, 
          // endDateTime:ev.end,
          startTime:ev.start.substring(11,16),
          endTime:ev.end.substring(11,16),
          authLevel:ev.authLevel,
          facebookEventLink:ev.facebookEventLink,
          facebookEventId:ev.facebookEventId,
          hideLocationAndTime:ev.hideLocationAndTime==1?1:0, 
          useRegistrationButton:ev.useRegistrationButton==1?1:0,
          color:ev.color,
          maxLimit:ev.maxLimit,
          calendarType,
        }
      }
      //alert(JSON.stringify(obj))
      navigate('/copy', obj)
  }

  const handleDeleteReply = reply => {
    if (reply.status === 'OK') {
      setSharedState({...sharedState, forceReloadCount:forceReloadCount+1})
      // window.location.reload() Replaced full reload with forceReloadCount 12/1-2025
    } else if (reply.status === 'ERROR') {
       alert(reply.message?reply.message:'No message')
    } else {
       alert('[DialogueSlide] ERROR: severe error: ' + JSON.stringify(reply))
    }  
  }  

  const handleDeleteSingle = () =>  {
      let text = "Press OK to delete this event (eventId=" + eventId + ")";
      // eslint-disable-next-line no-restricted-globals
      //if (confirm(text) === true) {
        const irl = '/cancelEvent'
        serverPost(irl,  {tblCalendar, eventId, email:signinEmail, startDateTime:event.start}, handleDeleteReply)
      // } 
  }  

  const handleDeleteAll = () => {
      let reply = "Press OK to delete all occurrences of this event (eventId=" + eventId + ")";
      // eslint-disable-next-line no-restricted-globals
      if (confirm(reply) === true) {
        const irl = '/cancelEvent'
        serverPost(irl,  {tblCalendar, eventId, email:signinEmail}, handleDeleteReply)
      } 
  }
  
  const handleListRegistrations = e => {
      navigate('/listRegistration', {state:{eventIdExtended, tblRegistration}})
  }

    const handleRegistration = () => {
        if (event.ava <= 0) {
          alert('No slots available')
        } else if (!organizerEmail) {
          alert('No organizerEmail')
        } else {
          navigate('/registration', {state:{calendarType, eventIdExtended, maxLimit, ava, title, organizerEmail, dateRangeTime}})
        }  
    }

  const authLevel = sharedState.authLevel
  const privateEvent = event.private==1?true:false
  const useRegistrationButton = event.useRegistrationButton==1?true:false
 
  // You are authorized if you own event or (authLevel is 8 and not private) or authLevel=16
  const authorized = (signinEmail === event.email) || (authLevel === 16) || ((authLevel === 8) && !privateEvent)
  const linkToFacebook=event.facebookEventLink?event.facebookEventLink:event.facebookEventId?"https://www.facebook.com/events/" + event.facebookEventId:undefined
  return (
    <div style={{maxWidth:'100%'}}>
      <Dialog
        open={open}
        onClose={()=>setOpen(false)}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        maxWidth="sm"
        PaperProps={{
          sx: {
            borderRadius: 3,
            boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
            overflow: 'hidden',
          },
        }}
      >
      {event.title?
        <DialogTitle
          sx={{
            px: 3,
            pt: 3,
            pb: 1.5,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Box>
            <Typography variant="h5" fontWeight={700} lineHeight={1.3}>
              {event.title}
            </Typography>
          </Box>

          <IconButton
            onClick={handleClose}
            size="small"
            sx={{
              bgcolor: 'action.hover',
              '&:hover': { bgcolor: 'action.selected' },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
      :null}
          <DialogContent>
        <Stack spacing={2.5}>
          {/* Date & Time Card */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{
                flex: 1,
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'grey.50',
              }}
            >
              <Avatar
                sx={{
                  bgcolor: 'primary.main',
                  width: 36,
                  height: 36,
                }}
              >
                <CalendarIcon fontSize="small" />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Datum
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {dayjs(event.start).format('ddd, MMM D, YYYY')}
                </Typography>

              </Box>
            </Stack>

            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{
                flex: 1,
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'grey.50',
              }}
            >
              <Avatar
                sx={{
                  bgcolor: 'secondary.main',
                  width: 36,
                  height: 36,
                }}
              >
                <TimeIcon fontSize="small" />
              </Avatar>
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Tid
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {dayjs(event.start).format('HH:mm')} –{' '}
                  {dayjs(event.end).format('HH:mm')}
                </Typography>
              </Box>
            </Stack>
          </Stack>
          {event.location?
            <Stack
              direction="row"
              spacing={1.5}
              alignItems="center"
              sx={{
                flex: 1,
                p: 1.5,
                borderRadius: 2,
                bgcolor: 'grey.50',
              }}
            >
              <Box>
                <Typography variant="caption" color="text.secondary">
                  Plats
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                    📍 {event.location}
                </Typography>
              </Box>
            </Stack>
          :null}
          {/* Description */}
          {event.description && (
            <Box>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                gutterBottom
              >
                Om denna händelse
              </Typography>
              <Typography
                variant="body1"
                color="text.primary"
                sx={{
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  lineHeight: 1.6,
                }}
              >
                <div dangerouslySetInnerHTML={{__html:event.description}} />
              </Typography>
            </Box>
          )}

          {/* Expandable Registration List */}
          {showRegistrations && (
            <Box sx={{ pt: 1 }}>
              <Divider sx={{ mb: 2 }} />
              <ViewRegistrationSimple event={event} />
            </Box>
          )}
        </Stack>
          </DialogContent>
          <DialogActions>
          {authorized===true? 
            <>
              <IconButton
                size="small"
                edge="start"
                color="inherit"
                sx={{ mr: 0 }}
                onClick={handleUpdate}
              >
                <Tooltip title='Update this event'>
                  <EditIcon />
                </Tooltip>          
              </IconButton>
              <IconButton
                size="small"
                edge="start"
                color="inherit"
                sx={{ mr: 0 }}
                onClick={handleCopy}
              >
                <Tooltip title='Copy this event to new dates and times'>
                <ContentCopyIcon />
                </Tooltip>
              </IconButton>
              <IconButton
                size="small"
                edge="start"
                color="inherit"
                sx={{ mr: 0 }}
                onClick={e=>handleDeleteSingle(e, event)}
              >
                <Tooltip title='Delete this event'>
                  <DeleteIcon />
                </Tooltip>
              </IconButton>
              <IconButton
                size="small"
                edge="start"
                color="inherit"
                sx={{ mr: 0 }}
                onClick={e=>handleDeleteAll(e, event)}
              >
                <Tooltip title='Delete all repeated events when repeat checkbox was marked in Add'>
                  <DeleteSweepIcon />
                </Tooltip>
              </IconButton>
              {useRegistrationButton?
              <IconButton
                  size="small"
                  edge="start"
                  color="inherit"
                  sx={{ mr: 0 }}
                  onClick={handleListRegistrations}
              >
                <Tooltip title='list all registrations'>
                <PeopleAltIcon />
                </Tooltip>
              </IconButton>
              :null}
            </> // authorized
            :useRegistrationButton?
            <>
                <Tooltip title={<h3 className='title is-3'>{event.ava >0?'Click here to register':'No slots available'}</h3>}>
                  <IconButton variant="outlined" onClick={handleRegistration}>
                    {event.ava > 0?<PersonAddAlt1RoundedIcon />:<PersonAddDisabledRoundedIcon />}
                  </IconButton>
                </Tooltip>
            </>
            :null}
        </DialogActions>
      </Dialog>
    </div>
  );

}


