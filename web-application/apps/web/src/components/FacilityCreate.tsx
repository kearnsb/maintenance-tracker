import * as React from 'react';
import { useNavigate } from 'react-router';
import useNotifications from '../hooks/useNotifications/useNotifications';
import {
  createFacility,
  validate as validateFacility,
} from '../data/facilities';
import type { Facility } from '@maintenance-tracker/shared-types';
import FacilityForm from './FacilityForm';
import type { FormFieldValue, FacilityFormState } from './FacilityForm';
import PageContainer from './PageContainer';
import { useQueryClient, useMutation } from '@tanstack/react-query';



const INITIAL_FORM_VALUES: Partial<FacilityFormState['values']> = {
  name: '',
};


export default function FacilityCreate() {
  const navigate = useNavigate();

  const notifications = useNotifications();

  const [formState, setFormState] = React.useState<FacilityFormState>(() => ({
    values: INITIAL_FORM_VALUES,
    errors: {},
  }));
  const formValues = formState.values;
  const formErrors = formState.errors;

  const queryClient = useQueryClient();
  
  const { mutateAsync } = useMutation({
    mutationFn: createFacility,
    onSuccess: () => {
    // Invalidate and refetch the 'facilities' list so the UI updates
    queryClient.invalidateQueries({ queryKey: ['facilities'] });
    },
  });
  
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
    setFormValues(INITIAL_FORM_VALUES);
  }, [setFormValues]);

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
      //await createFacility(formValues as Omit<Facility, 'id'>);
      await mutateAsync(formValues);
      notifications.show('Facility created successfully.', {
        severity: 'success',
        autoHideDuration: 3000,
      });

      navigate('/facilities');
    } catch (createError) {
      notifications.show(
        `Failed to create facility. Reason: ${(createError as Error).message}`,
        {
          severity: 'error',
          autoHideDuration: 3000,
        },
      );
      throw createError;
    }
  }, [formValues, navigate, notifications, setFormErrors]);

  return (
    <PageContainer
      title="New Facility"
      breadcrumbs={[{ title: 'Facilities', path: '/facilities' }, { title: 'New' }]}
    >
      <FacilityForm
        formState={formState}
        onFieldChange={handleFormFieldChange}
        onSubmit={handleFormSubmit}
        onReset={handleFormReset}
        submitButtonLabel="Create"
      />
    </PageContainer>
  );
}
