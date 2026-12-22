import { createSlice } from '@reduxjs/toolkit';
const appointmentSlice = createSlice({
  name: 'appointment',
  initialState: { selectedService: '' },
  reducers: {
    setSelectedService: (state, action) => { state.selectedService = action.payload; },
    clearSelectedService: (state) => { state.selectedService = ''; },
  },
});
export const { setSelectedService, clearSelectedService } = appointmentSlice.actions;
export default appointmentSlice.reducer;
