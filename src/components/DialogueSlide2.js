import { useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Avatar,
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Divider,
  IconButton,
  Paper,
  Stack,
  Tooltip,
  Typography,
} from '@mui/material';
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
import dayjs from 'dayjs';

import { AuthContext } from '../login/FirebaseAuth';
import { serverFetchData } from '../services/serverFetch';
import { serverPost } from '../services/serverPost';
import {
  ADMINISTRATORS,
  CALENDAR,
  CALENDAR_TYPE,
  MAX_LIMIT_UNSET,
} from '../services/const';
import { useSharedState } from '../store';
import ViewRegistrationSimple from './ViewRegistrationSimple';

export default ({
  open,
  setOpen,
  event,
  calendarType = CALENDAR_TYPE.REGULAR,
}) => {
  const { user } = useContext(AuthContext);
  const [sharedState, setSharedState] = useSharedState();
  const forceReloadCount = sharedState?.forceReloadCount ?? 0;
  const navigate = useNavigate();

  const [showRegistrations, setShowRegistrations] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [loading, setLoading] = useState(false);
  const isAdmin = user && ADMINISTRATORS.includes(user.email);
  const isFull =
    event?.maxLimit &&
    event.maxLimit !== MAX_LIMIT_UNSET &&
    (event?.registeredCount ?? 0) >= event.maxLimit;

  useEffect(() => {
    if (!open || !event?.id || !user) return;
    // Fetch user registration status here
  }, [open, event?.id, user]);

  const handleClose = () => {
    setShowRegistrations(false);
    setOpen(false);
  };

  const triggerReload = () => {
    setSharedState((prev) => ({
      ...prev,
      forceReloadCount: forceReloadCount + 1,
    }));
  };

  const handleToggleRegistration = async () => {
    setLoading(true);
    try {
      const endpoint = isRegistered ? '/unregister' : '/register';
      await serverPost(endpoint, { eventId: event.id, userId: user.uid });
      setIsRegistered(!isRegistered);
      triggerReload();
    } finally {
      setLoading(false);
    }
  };

  if (!event) return null;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 3,
          boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
          overflow: 'hidden',
        },
      }}
    >
      {/* Top Header with Category Badge & Close Button */}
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
          <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
            <Chip
              label={
                calendarType === CALENDAR_TYPE.REGULAR ? 'Event' : calendarType
              }
              size="small"
              color="primary"
              variant="soft"
              sx={{
                fontWeight: 600,
                bgcolor: 'primary.50',
                color: 'primary.main',
              }}
            />
            {event.maxLimit !== MAX_LIMIT_UNSET && (
              <Chip
                icon={<PeopleAltIcon sx={{ fontSize: 16 }} />}
                label={`${event.registeredCount ?? 0} / ${event.maxLimit} spots`}
                size="small"
                color={isFull ? 'error' : 'default'}
                variant="outlined"
                sx={{ fontWeight: 500 }}
              />
            )}
          </Stack>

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

      {/* Admin Action Toolbar */}
      {isAdmin && (
        <Box sx={{ px: 3, pb: 1.5 }}>
          <Paper
            variant="outlined"
            sx={{
              px: 1.5,
              py: 0.75,
              borderRadius: 2,
              bgcolor: 'grey.50',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Typography
              variant="caption"
              fontWeight={600}
              color="text.secondary"
              sx={{ textTransform: 'uppercase', letterSpacing: 0.5 }}
            >
              Admin Controls
            </Typography>
            <Stack direction="row" spacing={0.5}>
              <Tooltip title="Edit Event">
                <IconButton
                  size="small"
                  color="primary"
                  onClick={() => navigate(`/edit/${event.id}`)}
                >
                  <EditIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Duplicate Event">
                <IconButton size="small" color="info">
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="View Registrations">
                <IconButton
                  size="small"
                  color={showRegistrations ? 'primary' : 'default'}
                  onClick={() => setShowRegistrations(!showRegistrations)}
                >
                  <PeopleAltIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Divider orientation="vertical" flexItem sx={{ mx: 0.5 }} />
              <Tooltip title="Delete Event">
                <IconButton size="small" color="error">
                  <DeleteIcon fontSize="small" />
                </IconButton>
              </Tooltip>
              <Tooltip title="Delete Recurring Series">
                <IconButton size="small" color="error">
                  <DeleteSweepIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Paper>
        </Box>
      )}

      <Divider />

      {/* Main Content */}
      <DialogContent sx={{ px: 3, py: 2.5 }}>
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
                  Date
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {dayjs(event.start).format('ddd, MMM D, YYYY')}
                </Typography>
                <br/>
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
                  Time
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {dayjs(event.start).format('HH:mm')} –{' '}
                  {dayjs(event.end).format('HH:mm')}
                </Typography>
              </Box>
            </Stack>
          </Stack>

          {/* Description */}
          {event.description && (
            <Box>
              <Typography
                variant="subtitle2"
                color="text.secondary"
                gutterBottom
              >
                About this event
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
                {event.description}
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
      </DialogActions>


    </Dialog>
  );

}
