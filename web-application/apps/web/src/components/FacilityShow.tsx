import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate, useParams } from 'react-router';
import { useDialogs } from '../hooks/useDialogs/useDialogs';
import useNotifications from '../hooks/useNotifications/useNotifications';
import {
  fetchFacility as getFacility,
} from '../data/facilities';
import type { Facility } from '@maintenance-tracker/shared-types';
import PageContainer from './PageContainer';
import {useQuery} from '@tanstack/react-query';

export default function FacilityShow() {
  const { facilityId } = useParams();
  const navigate = useNavigate();

  /*
  const [facility, setFacility] = React.useState<Facility | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [error, setError] = React.useState<Error | null>(null);
*/

/*
  const loadData = React.useCallback(async () => {
    setError(null);
    setIsLoading(true);

    try {
      const showData = await getEmployee(Number(employeeId));

      setEmployee(showData);
    } catch (showDataError) {
      setError(showDataError as Error);
    }
    setIsLoading(false);
  }, [employeeId]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);
*/
  const { data, isPending, error, refetch } = useQuery({
          queryKey: ['facility', facilityId],
          queryFn: () => getFacility(Number(facilityId)),
  });

  const facility: Facility | undefined = data;
  const handleFacilityEdit = React.useCallback(() => {
    navigate(`/facilities/${facilityId}/edit`);
  }, [navigate, facilityId]);

  /*
  const handleFacilityDelete = React.useCallback(async () => {
    if (!facility) {
      return;
    }

    const confirmed = await dialogs.confirm(
      `Do you wish to delete ${facility.name}?`,
      {
        title: `Delete employee?`,
        severity: 'error',
        okText: 'Delete',
        cancelText: 'Cancel',
      },
    );

    if (confirmed) {
      setIsLoading(true);
      try {
        await deleteEmployee(Number(employeeId));

        navigate('/employees');

        notifications.show('Employee deleted successfully.', {
          severity: 'success',
          autoHideDuration: 3000,
        });
      } catch (deleteError) {
        notifications.show(
          `Failed to delete employee. Reason:' ${(deleteError as Error).message}`,
          {
            severity: 'error',
            autoHideDuration: 3000,
          },
        );
      }
      setIsLoading(false);
    }
  }, [facility, dialogs, employeeId, navigate, notifications]);
  */
  const handleBack = React.useCallback(() => {
    navigate('/facilities');
  }, [navigate]);

  const renderShow = React.useMemo(() => {
    if (isPending) {
      return (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            m: 1,
          }}
        >
          <CircularProgress />
        </Box>
      );
    }
    if (error) {
      return (
        <Box sx={{ flexGrow: 1 }}>
          <Alert severity="error">{error.message}</Alert>
        </Box>
      );
    }

    return facility ? (
      <Box sx={{ flexGrow: 1, width: '100%' }}>
        <Grid container spacing={2} sx={{ width: '100%' }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Paper sx={{ px: 2, py: 1 }}>
              <Typography variant="overline">Name</Typography>
              <Typography variant="body1" sx={{ mb: 1 }}>
                {facility.name}
              </Typography>
            </Paper>
          </Grid>
        </Grid>
        <Divider sx={{ my: 3 }} />
        <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
          <Button
            variant="contained"
            startIcon={<ArrowBackIcon />}
            onClick={handleBack}
          >
            Back
          </Button>
          <Stack direction="row" spacing={2}>
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              onClick={handleFacilityEdit}
            >
              Edit
            </Button>
          </Stack>
        </Stack>
      </Box>
    ) : null;
  }, [
    isPending,
    error,
    facility,
    handleBack,
    handleFacilityEdit,
  ]);

  const pageTitle = `Facility ${facility?.id}`;

  return (
    <PageContainer
      title={pageTitle}
      breadcrumbs={[
        { title: 'Facilities', path: '/facilities' },
        { title: pageTitle },
      ]}
    >
      <Box sx={{ display: 'flex', flex: 1, width: '100%' }}>{renderShow}</Box>
    </PageContainer>
  );
}
