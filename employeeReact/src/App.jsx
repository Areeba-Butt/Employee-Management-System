import {BrowserRouter,Routes,Route} from 'react-router-dom'
import AppNavbar from './components/Navbar'
import HomePage from "./pages/home"
import EmployeesPage from "./pages/employees"
import AttendancePage from "./pages/Attendance"
import AddEmployee from "./pages/addEmployee"
import EditEmployeePage from "./pages/editEmployee"
import Register from "./pages/Register"
import AdminDashboard from "./pages/AdminDashboard"
import Login from "./pages/Login"
const App=()=>{
    return(
        <BrowserRouter>
        <AppNavbar/>
        <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/employees" element={<EmployeesPage/>}/>
            <Route path="/attendance" element={<AttendancePage/>}/>
            <Route path="/add" element={<AddEmployee/>}/>
            <Route path="/edit/:id" element={<EditEmployeePage/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/admin-dashboard" element={<AdminDashboard/>}/>
        </Routes>
        </BrowserRouter>
    )
}
export default App;

