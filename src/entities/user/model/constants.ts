export const USER_FILTER = {
  ALL: 'All',
} as const;

export type UserFilterType = (typeof USER_FILTER)[keyof typeof USER_FILTER];

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
}
