import { doctor, doctors } from '../constants/site.js';
export const doctorService = {
  getDoctors: () => [doctor],
  getDoctorById: (id) => (doctor.id === id ? doctor : null),
  getBookingOptions: () => doctors,
};
export default doctorService;
