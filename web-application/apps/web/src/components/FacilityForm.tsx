import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import FormGroup from '@mui/material/FormGroup';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useNavigate } from 'react-router';
import type { Facility } from '@maintenance-tracker/shared-types';
import { useQueryClient, useMutation } from '@tanstack/react-query';
import {
  createFacility
} from '../data/facilities';

export interface FacilityFormState {
  values: Partial<Omit<Facility, 'id'>>;
  errors: Partial<Record<keyof FacilityFormState['values'], string>>;
}

export type FormFieldValue = string;

export interface FacilityFormProps {
  formState: FacilityFormState;
  onFieldChange: (
    name: keyof FacilityFormState['values'],
    value: FormFieldValue,
  ) => void;
  onSubmit: (formValues: Partial<FacilityFormState['values']>) => Promise<void>;
  onReset?: (formValues: Partial<FacilityFormState['values']>) => void;
  submitButtonLabel: string;
  backButtonPath?: string;
}

export default function FacilityForm(props: FacilityFormProps) {
  const {
    formState,
    onFieldChange,
    onSubmit,
    onReset,
    submitButtonLabel,
    backButtonPath,
  } = props;

  const formValues = formState.values;
  const formErrors = formState.errors;

  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const queryClient = useQueryClient();
  
  const { mutateAsync } = useMutation({
    mutationFn: createFacility,
    onSuccess: () => {
      // Invalidate and refetch the 'facilities' list so the UI updates
      queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });

  const handleSubmit = React.useCallback(
    async (event: React.SubmitEvent<HTMLFormElement>) => {
      event.preventDefault();

      setIsSubmitting(true);
      try {
        //await onSubmit(formValues);
        await mutateAsync(formValues);
      } finally {
        setIsSubmitting(false);
      }
    },
    [formValues, onSubmit],
  );

  const handleTextFieldChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      onFieldChange(
        event.target.name as keyof FacilityFormState['values'],
        event.target.value,
      );
    },
    [onFieldChange],
  );

  const handleReset = React.useCallback(() => {
    if (onReset) {
      onReset(formValues);
    }
  }, [formValues, onReset]);

  const handleBack = React.useCallback(() => {
    navigate(backButtonPath ?? '/employees');
  }, [navigate, backButtonPath]);

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      autoComplete="off"
      onReset={handleReset}
      sx={{ width: '100%' }}
    >
      <FormGroup>
        <Grid container spacing={2} sx={{ mb: 2, width: '100%' }}>
          <Grid size={{ xs: 12, sm: 6 }} sx={{ display: 'flex' }}>
            <TextField
              value={formValues.name ?? ''}
              onChange={handleTextFieldChange}
              name="name"
              label="Name"
              error={!!formErrors.name}
              helperText={formErrors.name ?? ' '}
              fullWidth
            />
          </Grid>
        </Grid>
      </FormGroup>
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'space-between' }}>
        <Button
          variant="contained"
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
        >
          Back
        </Button>
        <Button
          type="submit"
          variant="contained"
          size="large"
          loading={isSubmitting}
        >
          {submitButtonLabel}
        </Button>
      </Stack>
    </Box>
  );
}
