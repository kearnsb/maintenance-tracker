import type { Facility } from '@maintenance-tracker/shared-types';

export const createFacility = async (newFacility: Partial<Facility>): Promise<Facility> => {
  const response = await fetch('http://localhost:3000/facilities', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(newFacility),
  });

  if (!response.ok) {
    throw new Error('Failed to create facility');
  }

  return response.json();
};

export const updateFacility = async ({ id, updates }: { id: number; updates: Partial<Facility> }): Promise<Facility> => {
  const response = await fetch(`http://localhost:3000/facilities/${id}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(updates),
  });

  if (!response.ok) {
    throw new Error(`Failed to update facility: ${response.statusText}`);
  }

  return response.json();
};

export const fetchFacilities = async (): Promise<Facility[]> => {
    const response = await fetch('http://localhost:3000/facilities');
    if (!response.ok) {
      throw new Error('Failed to fetch facilities');
    }
  return response.json();
};

export const fetchFacility = async (id: number): Promise<Facility> => {
    const response = await fetch(`http://localhost:3000/facilities/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch facility');
    }
  return response.json();
};

// Validation follows the [Standard Schema](https://standardschema.dev/).

type ValidationResult = { issues: { message: string; path: (keyof Facility)[] }[] };

export function validate(facility: Partial<Facility>): ValidationResult {
  let issues: ValidationResult['issues'] = [];

  if (!facility.name) {
    issues = [...issues, { message: 'Name is required', path: ['name'] }];
  }

  return { issues };
}

/*
export async function getMany({
  paginationModel,
  filterModel,
  sortModel,
}: {
  paginationModel: GridPaginationModel;
  sortModel: GridSortModel;
  filterModel: GridFilterModel;
}): Promise<{ items: Facility[]; itemCount: number }> {
  
  const { data, isLoading, error } = useQuery({
    queryKey: ['facilities'],
    queryFn: fetchFacilities,
  });
  
  const startIndex = paginationModel.page * paginationModel.pageSize;
  const endIndex = startIndex + paginationModel.pageSize;
  const paginatedFacilities = data?.slice(startIndex, endIndex) ?? [];

  return {
    items: paginatedFacilities,
    itemCount: data?.length ?? 0,
  };
  
}
  */