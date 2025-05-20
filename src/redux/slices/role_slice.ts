import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

interface RoleType {
    value: number
    label: string
}

export const ArrayRole: RoleType[] = [
    {
        value: 1,
        label: 'Học viên',
    },
    {
        value: 2,
        label: 'Giáo viên',
    },
    {
        value: 3,
        label: 'Ban giám hiệu',
    },
]

interface CounterState {
  role: RoleType | null
}

const initialState: CounterState = {
  role: null,
}

export const roleSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
 
    onChangeRole: (state, action: PayloadAction<RoleType>) => {
      state.role = action.payload
    },
  },
})

export const { onChangeRole } = roleSlice.actions
