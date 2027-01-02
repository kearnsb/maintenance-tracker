import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import CircularProgress from '@mui/material/CircularProgress';
import { useNavigate, useParams } from 'react-router';
import useNotifications from '../hooks/useNotifications/useNotifications';
import {
  fetchFacility as getFacility,
  updateFacility,
  validate as validateFacility,
} from '../data/facilities';
import FacilityForm from './FacilityForm';
import type { FormFieldValue, FacilityFormState } from './FacilityForm';
import PageContainer from './PageContainer';
import { useMutation, useQueryClient, useQuery } from '@tanstack/react-query';

function FacilityEditForm({
  initialValues,
  onSubmit,
}: {
  initialValues: Partial<FacilityFormState['values']>;
  onSubmit: (formValues: Partial<FacilityFormState['values']>) => Promise<void>;
}) {
  const { facilityId } = useParams();
  const navigate = useNavigate();

  const notifications = useNotifications();

  const [formState, setFormState] = React.useState<FacilityFormState>(() => ({
    values: initialValues,
    errors: {},
  }));
  const formValues = formState.values;
  const formErrors = formState.errors;

  const setFormValues = React.useCallback(
    (newFormValues: Partial<FacilityFormState['values']>) => {
      setFormState((previousState) => ({
        ...previousState,
        values: newFormValues,
      }));
    },
    [],
  );

  const setFormErrors = React.useCallback(
    (newFormErrors: Partial<FacilityFormState['errors']>) => {
      setFormState((previousState) => ({
        ...previousState,
        errors: newFormErrors,
      }));
    },
    [],
  );

  const handleFormFieldChange = React.useCallback(
    (name: keyof FacilityFormState['values'], value: FormFieldValue) => {
      const validateField = async (values: Partial<FacilityFormState['values']>) => {
        const { issues } = validateFacility(values);
        setFormErrors({
          ...formErrors,
          [name]: issues?.find((issue) => issue.path?.[0] === name)?.message,
        });
      };

      const newFormValues = { ...formValues, [name]: value };

      setFormValues(newFormValues);
      validateField(newFormValues);
    },
    [formValues, formErrors, setFormErrors, setFormValues],
  );

  const handleFormReset = React.useCallback(() => {
    setFormValues(initialValues);
  }, [initialValues, setFormValues]);

  const handleFormSubmit = React.useCallback(async () => {
    const { issues } = validateFacility(formValues);
    if (issues && issues.length > 0) {
      setFormErrors(
        Object.fromEntries(issues.map((issue) => [issue.path?.[0], issue.message])),
      );
      return;
    }
    setFormErrors({});

    try {
      await onSubmit(formValues);
      notifications.show('Facility edited successfully.', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/Facilitys');
    } catch (editError) {
      notifications.show(
        `Failed to edit Facility. Reason: ${(editError as Error).message}`,
        {
          severity: 'error',
          autoHideDuration: 3000,
        },
      );
      throw editError;
    }
  }, [formValues, navigate, notifications, onSubmit, setFormErrors]);

  return (
    <FacilityForm
      formState={formState}
      onFieldChange={handleFormFieldChange}
      onSubmit={handleFormSubmit}
      onReset={handleFormReset}
      submitButtonLabel="Save"
      backButtonPath={`/Facilitys/${facilityId}`}
    />
  );
}

export default function FacilityEdit() {
  const { facilityId } = useParams();
  const queryClient = useQueryClient();
  const {
    data: facility,
    isPending,
    error,
  } = useQuery({
    queryKey: ['facility', facilityId],
    queryFn: () => getFacility(Number(facilityId)),
    enabled: Boolean(facilityId),
  });

  const { mutateAsync } = useMutation({
    mutationFn: updateFacility,
    onSuccess: (updatedFacility) => {
      // Invalidate both the list and the specific item cache to trigger a fresh fetch
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
      queryClient.invalidateQueries({ queryKey: ['facilities', updatedFacility.id] });
    },
  });

  const handleSubmit = React.useCallback(
    async (formValues: Partial<FacilityFormState['values']>) => {
      await mutateAsync({ id: Number(facilityId), updates: formValues });
    },
    [facilityId, mutateAsync],    
  );
  
  let content: React.ReactNode = null;

  if (isPending) {
    content = (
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
    } else if (error) {
      content = (
        <Box sx={{ flexGrow: 1 }}>
          <Alert severity="error">{error.message}</Alert>
        </Box>
      );
    } else if (facility) {
    content = (
      <FacilityEditForm initialValues={facility} onSubmit={handleSubmit} />
    );
  }

  return (
    <PageContainer
      title={`Edit Facility ${facilityId}`}
      breadcrumbs={[
        { title: 'Facilitys', path: '/Facilitys' },
        { title: `Facility ${facilityId}`, path: `/Facilitys/${facilityId}` },
        { title: 'Edit' },
      ]}
    >
      <Box sx={{ display: 'flex', flex: 1 }}>{content}</Box>
    </PageContainer>
  );
}
