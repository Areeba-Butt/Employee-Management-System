import axios from 'axios'
const api=axios.create({
    baseURL:import.meta.env.VITE_API_URL,
    headers:{'content-type':'application/json'}
})
export const getAllEmployee=async()=>(await api.get('/api/employee/all')).data
export const addEmployee=async(data)=>(await api.post('/api/employee/add',data)).data
export const getEmployeeById=async(id)=>(await api.get(`/api/employee/getEmployee/${id}`)).data
export const updateEmployee=async(id,data)=>(await api.put(`/api/employee/update/${id}`,data)).data
export const deleteEmployee=async(id)=>(await api.delete(`/api/employee/delete/${id}`)).data

// Attendance endpoints
export const getTodayAttendance = async () => (await api.get('/api/attendance/today')).data;
export const checkIn = async (data) => (await api.post('/api/attendance/checkin', data)).data;
export const checkOut = async (data) => (await api.post('/api/attendance/checkout', data)).data;
export const getEmployeeAttendanceHistory = async (employeeId) => (await api.get(`/api/attendance/history/${employeeId}`)).data;