import React from 'react';
import { MAX_LIMIT_UNSET, CALENDAR, CALENDAR_TYPE } from '../services/const';
import { useNavigate } from 'react-router-dom';
import moment from 'moment-with-locales-es6';
import { Box, Typography, IconButton, Tooltip, Stack } from '@mui/material';
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded';
import PersonAddDisabledRoundedIcon from '@mui/icons-material/PersonAddDisabled';
import PeopleAltRoundedIcon from '@mui/icons-material/PeopleAltRounded';
import AccessTimeRoundedIcon from '@mui/icons-material/AccessTimeRounded';

const language = 'SV';
const CULTURE = (language) => (language === 'SV' ? 'sv' : language === 'ES' ? 'es' : 'en');

const TEXTS = {
  button: { SV: 'Info', ES: 'Info', EN: 'Info' },
  GO_BACK: { SV: 'Stäng', ES: 'Cerrer', EN: 'Close' },
  REG: { SV: 'Anmälan', ES: 'Registrar', EN: 'Register' },
  LIST: { SV: 'Deltagare', ES: 'Participantes', EN: 'Participants' },
  DANCE: { SV: 'Dansa', ES: 'Bailar', EN: 'Dance' },
  CLASSES: { SV: 'Lektioner', ES: 'Clases', EN: 'Classes' },
  ENDED: { SV: 'Slutade', ES: 'Terminó', EN: 'Ended' },
  WHOLE_DAY: { SV: 'hela dagen', EN: 'all day', ES: 'toto el dia' },
};

const getCardSizing = (ev) => {
  const { durationHours = 1, title = '' } = ev;
  const length = title.trim().length;

  const minHeight =
    durationHours < 4
      ? Math.max(durationHours * 20, 68)
      : 4 * 20 + Math.min((durationHours - 4) * 3, 90);

  let fontSize =
    durationHours < 2.5
      ? 15
      : durationHours < 3.0
      ? 16
      : durationHours < 4.0
      ? 17
      : durationHours < 11
      ? 18
      : durationHours < 48
      ? 20
      : 22;

  if (length > 60) {
    fontSize -= 3;
  } else if (length > 40) {
    fontSize -= 2;
  }

  return { minHeight, fontSize };
};

const CalendarSmall = (props) => {
  const { events = [], handleSelectEvent, calendarType, signinEmail } = props;
  const navigate = useNavigate();

  moment.locale(CULTURE(language));

  const renderEvent = (event) => {
    const mstart = event.mstart;
    const mend = event.mend;
    const maxLimit = event.maxLimit ? event.maxLimit : MAX_LIMIT_UNSET;
    const timeRange = event.timeRange;
    const dateRange = event.dateRange;
    const organizerEmail = event.email;
    const title = event.title;
    const dateRangeTime = event.dateRangeTime;
    const useRegistrationButton = event.useRegistrationButton == 1 ? 1 : 0;
    const trStyle = event.style || {};
    const forceSmallFonts = event.forceSmallFonts;
    const authorized = signinEmail === organizerEmail;
    const isLongEvent = event.moreThan11Hours && !forceSmallFonts;

    const { minHeight, fontSize } = getCardSizing(event);

    // Modern datum-formatering från mstart & mend
    const hasMoments = mstart && mend;
    const isMultiDay = hasMoments && !mstart.isSame(mend, 'day');
    const weekdayLabel = hasMoments
      ? (isMultiDay
          ? `${mstart.format('ddd')}–${mend.format('ddd')}`
          : mstart.format('dddd')
        )
          .replace(/\./g, '')
          .toUpperCase()
      : '';

    const dayNumberLabel = hasMoments
      ? isMultiDay
        ? `${mstart.format('D')}–${mend.format('D')}`
        : mstart.format('D')
      : '';

    const monthLabel = hasMoments
      ? (isMultiDay && !mstart.isSame(mend, 'month')
          ? `${mstart.format('MMM')}/${mend.format('MMM')}`
          : mstart.format('MMM')
        )
          .replace(/\./g, '')
          .toUpperCase()
      : '';

    // Behåll eventets egen bakgrund/textfärg från event.style, ersätt vit bakgrund med djup skifferton
    const backgroundColor =
      trStyle.backgroundColor &&
      trStyle.backgroundColor.toLowerCase() !== '#ffffff' &&
      trStyle.backgroundColor.toLowerCase() !== '#fff' &&
      trStyle.backgroundColor.toLowerCase() !== 'white'
        ? trStyle.backgroundColor
        : '#1e293b';

    const color = trStyle.color || '#f8fafc';

    const handleRegistration = (e) => {
      e.stopPropagation();
      const ava = event.ava;
      const eventIdExtended = event.eventId + event.startDate;
      if (ava <= 0) {
        alert('No slots left on this event');
      } else {
        navigate('/registration', {
          state: {
            calendarType,
            eventIdExtended,
            maxLimit,
            ava,
            title,
            organizerEmail,
            dateRangeTime,
          },
        });
      }
    };

    const listRegistration = (e) => {
      e.stopPropagation();
      const eventIdExtended = event.eventId + event.startDate;
      const tblRegistration =
        CALENDAR[calendarType ? calendarType : CALENDAR_TYPE.REGULAR].TBL_REGISTRATION;
      navigate('/listRegistration', {
        state: { eventIdExtended, tblRegistration },
      });
    };

    return (
      <Box
        key={'Row' + event.productId}
        onClick={() => handleSelectEvent(event)}
        sx={{
          ...trStyle,
          backgroundColor,
          color,
          minHeight: `${minHeight}px`,
          height: 'auto',
          width: '100%',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1.5,
          p: 1.25,
          borderRadius: 3,
          boxShadow: '0 3px 10px rgba(0,0,0,0.18)',
          cursor: 'pointer',
          transition: 'transform 0.12s ease',
          '&:active': {
            transform: 'scale(0.99)',
          },
        }}
      >
        {/* VÄNSTER: Modern kalender-badge för datumet */}
        <Box
          sx={{
            minWidth: isMultiDay ? 74 : 62,
            px: 1,
            py: 0.9,
            borderRadius: 2.25,
            backgroundColor: 'rgba(0, 0, 0, 0.22)',
            border: '1px solid rgba(255, 255, 255, 0.16)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            flexShrink: 0,
            alignSelf: 'stretch',
          }}
        >
          {hasMoments ? (
            <>
              <Typography
                sx={{
                  fontSize: '0.64rem',
                  fontWeight: 700,
                  letterSpacing: '0.06em',
                  opacity: 0.85,
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                }}
              >
                {weekdayLabel.slice(0, isMultiDay ? 9 : 3)}
              </Typography>

              <Typography
                sx={{
                  fontSize: isMultiDay ? '1.15rem' : '1.45rem',
                  fontWeight: 800,
                  lineHeight: 1.15,
                  my: 0.2,
                  letterSpacing: '-0.02em',
                  whiteSpace: 'nowrap',
                }}
              >
                {dayNumberLabel}
              </Typography>

              <Typography
                sx={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  opacity: 0.9,
                  lineHeight: 1.1,
                  whiteSpace: 'nowrap',
                }}
              >
                {monthLabel}
              </Typography>
            </>
          ) : (
            <Typography
              sx={{
                fontSize: '0.8rem',
                fontWeight: 700,
                lineHeight: 1.2,
                whiteSpace: 'normal',
              }}
            >
              {dateRange}
            </Typography>
          )}
        </Box>

        {/* MITTEN: Tid, fullständigt datumintervall och hela titeln */}
        <Box sx={{ flex: 1, minWidth: 0 }}>
          {/* Tid- och datumrad */}
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 0.75,
              mb: 0.45,
            }}
          >
            {!isLongEvent && timeRange && (
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 0.4,
                  px: 0.85,
                  py: 0.2,
                  borderRadius: 1.5,
                  backgroundColor: 'rgba(255, 255, 255, 0.14)',
                }}
              >
                <AccessTimeRoundedIcon sx={{ fontSize: 13 }} />
                <Typography
                  component="span"
                  sx={{
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.01em',
                  }}
                >
                  {timeRange}
                </Typography>
              </Box>
            )}

            <Typography
              component="span"
              sx={{
                fontSize: '0.78rem',
                fontWeight: 600,
                opacity: 0.85,
                whiteSpace: 'normal',
              }}
            >
              {dateRange}
            </Typography>
          </Box>

          {/* Eventets fullständiga titel */}
          <Typography
            sx={{
              fontSize: `${fontSize}px`,
              fontWeight: 700,
              lineHeight: 1.28,
              whiteSpace: 'normal',
              wordBreak: 'break-word',
            }}
          >
            {title}
          </Typography>
        </Box>

        {/* HÖGER: Åtgärdsknappar */}
        {(useRegistrationButton === 1 || authorized) && (
          <Stack direction="row" spacing={0.5} alignItems="center" sx={{ flexShrink: 0 }}>
            {authorized && (
              <Tooltip title={TEXTS.LIST[language]}>
                <IconButton
                  onClick={listRegistration}
                  sx={{
                    color,
                    backgroundColor: 'rgba(255,255,255,0.14)',
                    p: 1,
                  }}
                >
                  <PeopleAltRoundedIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            )}

            {useRegistrationButton === 1 && (
              <Tooltip title={TEXTS.REG[language]}>
                <IconButton
                  key={event.productId}
                  onClick={handleRegistration}
                  sx={{
                    color,
                    backgroundColor: 'rgba(255,255,255,0.18)',
                    p: 1,
                  }}
                >
                  {event.cnt < event.maxLimit ? (
                    <PersonAddAlt1RoundedIcon />
                  ) : (
                    <PersonAddDisabledRoundedIcon />
                  )}
                </IconButton>
              </Tooltip>
            )}
          </Stack>
        )}
      </Box>
    );
  };
  return (
    <Stack spacing={1} sx={{ 
        width: '100%', 
        boxSizing: 'border-box', 
        p: 0.5, 
        background:'#990207',
      }}
    >
      {events.map((ev) => renderEvent(ev))}
    </Stack>
  );
};

export default CalendarSmall;
