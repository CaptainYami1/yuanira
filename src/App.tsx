import { Navigate, Route, Routes } from 'react-router'
// import { PublicRoute } from "./features/auth/PublicRoute"
// import { ProtectedRoute } from "./features/auth/ProtectedRoute"
import Layout from './appLayout/Layout'
import Login from './Pages/auth/Login'
import ForgotPassword from './Pages/auth/ForgotPassword'
import ResetPassword from './Pages/auth/ResetPassword'
import Overview from './Pages/Dashboard/Overview'
import Orders from './Pages/Orders/Orders'
import ViewOrder from './Pages/Orders/Action-Page/ViewOrder'
import Customers from './Pages/Customers/Customers'
import ViewCustomer from './Pages/Customers/Action-Page/ViewCustomer'
import Kyc from './Pages/Kyc-Review/Kyc'
import Complaints from './Pages/complaints/Complaints'
import ViewComplaint from './Pages/complaints/Action-page/ViewComplaint'
import Rates from './Pages/Rates&Charges/Rates'
import ReceivingAccounts from './Pages/Receiving accounts/ReceivingAccounts'
import AdminUsers from './Pages/Admin/AdminUsers'

function App() {
  return (
    <Routes>
      <Route index element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />

      <Route element={<Layout />}>
        <Route path="/overview" element={<Overview />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/orders/:orderId" element={<ViewOrder />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/customers/:customerId" element={<ViewCustomer />} />
        <Route path="/kyc-review" element={<Kyc />} />
        <Route path="/complaints" element={<Complaints />} />
        <Route path="/complaints/:complaintId" element={<ViewComplaint />} />
        <Route path="/rates-charges" element={<Rates />} />
        <Route path="/receiving-accounts" element={<ReceivingAccounts />} />
        <Route path="/admin-accounts" element={<AdminUsers />} />
      </Route>

      {/* <Route
        path="/*"
        element={
          <ProtectedRoute>
             <Layout />
          </ProtectedRoute>
        }
      /> */}
    </Routes>
  )
}

export default App
