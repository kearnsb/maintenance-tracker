import type { GridFilterModel, GridPaginationModel, GridSortModel } from '@mui/x-data-grid';

export interface Facility {
  id: number;
  name: string;
}

const INITIAL_FACILITIES_STORE: Facility[] = [
  {
    id: 1,
    name: 'Facility A',
  },
  {
    id: 2,
    name: 'Facility B',
  },
  {
    id: 3,
    name: 'Facility C',
  },
];

export function getFacilitiesStore(): Facility[] {
  const stringifiedFacilities = localStorage.getItem('facilities-store');
  return stringifiedFacilities ? JSON.parse(stringifiedFacilities) : INITIAL_FACILITIES_STORE;
}

export function setFacilitiesStore(facilities: Facility[]) {
  return localStorage.setItem('facilities-store', JSON.stringify(facilities));
}

export async function getMany({
  paginationModel,
  filterModel,
  sortModel,
}: {
  paginationModel: GridPaginationModel;
  sortModel: GridSortModel;
  filterModel: GridFilterModel;
}): Promise<{ items: Facility[]; itemCount: number }> {
  const facilitiesStore = getFacilitiesStore();

  let filteredFacilities = [...facilitiesStore];

  if (filterModel?.items?.length) {
    filterModel.items.forEach(({ field, value, operator }) => {
      if (!field || value == null) {
        return;
      }

      filteredFacilities = filteredFacilities.filter((facility) => {
        const facilityValue = facility[field as keyof Facility];

        switch (operator) {
          case 'contains':
            return String(facilityValue).toLowerCase().includes(String(value).toLowerCase());
          case 'equals':
            return facilityValue === value;
          case 'startsWith':
            return String(facilityValue).toLowerCase().startsWith(String(value).toLowerCase());
          case 'endsWith':
            return String(facilityValue).toLowerCase().endsWith(String(value).toLowerCase());
          case '>':
            return facilityValue > value;
          case '<':
            return facilityValue < value;
          default:
            return true;
        }
      });
    });
  }

  if (sortModel.length > 0) {
    const { field, sort } = sortModel[0];
    filteredFacilities.sort((a, b) => {
      if (a[field as keyof Facility] < b[field as keyof Facility]) return sort === 'asc' ? -1 : 1;
      if (a[field as keyof Facility] > b[field as keyof Facility]) return sort === 'asc' ? 1 : -1;
      return 0;
    });
  }

  const startIndex = paginationModel.page * paginationModel.pageSize;
  const endIndex = startIndex + paginationModel.pageSize;
  const paginatedFacilities = filteredFacilities.slice(startIndex, endIndex);

  return {
    items: paginatedFacilities,
    itemCount: filteredFacilities.length,
  };
}