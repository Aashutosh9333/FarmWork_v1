/*
 * WHY THIS FILE EXISTS: Central route table mapping URL -> page + allowed roles.
 * WHAT CODE / LOGIC WE WILL WRITE INSIDE IT: Public auth routes; protected role route groups with layouts; shared FarmMarket/FarmTech/ChatX; NotFound fallback.
 * WHAT DOES NOT GO HERE: Page UI, auth state storage, API calls.
 * CONNECTED TO: pages/, features/, layouts/, ProtectedRoute
 * BUILD PHASE / TODO ORDER: Phase 2, extend per module
 */

import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute.jsx';
import useAuth from '../hooks/useAuth.js';
import { ROLES, BUSINESS_ROLES, ALL_ROLES, ROLE_HOME } from '../utils/constants.js';

import FarmerLayout from '../layouts/FarmerLayout.jsx';
import OwnerLayout from '../layouts/OwnerLayout.jsx';
import KendraLayout from '../layouts/KendraLayout.jsx';
import AdminLayout from '../layouts/AdminLayout.jsx';

import Login from '../pages/auth/Login.jsx';
import Register from '../pages/auth/Register.jsx';
import RoleDetails from '../pages/auth/RoleDetails.jsx';

import FarmerHome from '../pages/farmer/Home.jsx';
import BookEquipment from '../pages/farmer/BookEquipment.jsx';
import MyWorkLand from '../pages/farmer/MyWorkLand.jsx';
import FarmerLedger from '../pages/farmer/Ledger.jsx';

import OwnerDashboard from '../pages/owner/Dashboard.jsx';
import WorkPipeline from '../pages/owner/WorkPipeline.jsx';
import MyEquipment from '../pages/owner/Equipment.jsx';
import OwnerLedger from '../pages/owner/Ledger.jsx';

import KendraDashboard from '../pages/kendra/Dashboard.jsx';
import KendraOrders from '../pages/kendra/Orders.jsx';
import KendraInventory from '../pages/kendra/Inventory.jsx';
import KendraLedger from '../pages/kendra/Ledger.jsx';

import AdminOverview from '../pages/admin/Overview.jsx';
import AdminUsers from '../pages/admin/Users.jsx';
import AdminLedgerMonitoring from '../pages/admin/LedgerMonitoring.jsx';
import AdminComplaints from '../pages/admin/Complaints.jsx';
import AdminReports from '../pages/admin/Reports.jsx';
import AdminSystemSettings from '../pages/admin/SystemSettings.jsx';

import Messages from '../pages/shared/Messages.jsx';
import Account from '../pages/shared/Account.jsx';
import NotFound from '../pages/shared/NotFound.jsx';

import MarketExplore from '../features/farmmarket/Explore.jsx';
import ListingDetail from '../features/farmmarket/ListingDetail.jsx';
import CreateListing from '../features/farmmarket/CreateListing.jsx';
import MyListings from '../features/farmmarket/MyListings.jsx';
import MyEnquiries from '../features/farmmarket/MyEnquiries.jsx';

import StoreHome from '../features/farmtech/StoreHome.jsx';
import Products from '../features/farmtech/Products.jsx';
import ProductDetail from '../features/farmtech/ProductDetail.jsx';
import Cart from '../features/farmtech/Cart.jsx';
import Checkout from '../features/farmtech/Checkout.jsx';
import MyOrders from '../features/farmtech/MyOrders.jsx';

import ChatXPage from '../features/chatx/ChatXPage.jsx';

function RootRedirect() {
  const auth = useAuth();
  if (auth?.loading) return <div className="min-h-screen flex items-center justify-center">Loading FarmWork...</div>;
  if (!auth?.user) return <Navigate to="/login" replace />;
  return <Navigate to={ROLE_HOME[auth.user.role] || '/login'} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/register/role-details" element={<RoleDetails />} />

      <Route element={<ProtectedRoute allowedRoles={[ROLES.FARMER]} />}>
        <Route path="/farmer" element={<FarmerLayout />}>
          <Route index element={<FarmerHome />} />
          <Route path="book-equipment" element={<BookEquipment />} />
          <Route path="my-work-land" element={<MyWorkLand />} />
          <Route path="ledger" element={<FarmerLedger />} />
          <Route path="messages" element={<Messages />} />
          <Route path="account" element={<Account />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.TRACTOR_OWNER]} />}>
        <Route path="/owner" element={<OwnerLayout />}>
          <Route index element={<OwnerDashboard />} />
          <Route path="work" element={<WorkPipeline />} />
          <Route path="equipment" element={<MyEquipment />} />
          <Route path="ledger" element={<OwnerLedger />} />
          <Route path="messages" element={<Messages />} />
          <Route path="account" element={<Account />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.KENDRA_OWNER]} />}>
        <Route path="/kendra" element={<KendraLayout />}>
          <Route index element={<KendraDashboard />} />
          <Route path="orders" element={<KendraOrders />} />
          <Route path="inventory" element={<KendraInventory />} />
          <Route path="ledger" element={<KendraLedger />} />
          <Route path="messages" element={<Messages />} />
          <Route path="account" element={<Account />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={[ROLES.ADMIN]} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverview />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="ledger-monitoring" element={<AdminLedgerMonitoring />} />
          <Route path="complaints" element={<AdminComplaints />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSystemSettings />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute allowedRoles={BUSINESS_ROLES} />}>
        <Route path="/farmmarket" element={<MarketExplore />} />
        <Route path="/farmmarket/listings/:id" element={<ListingDetail />} />
        <Route path="/farmmarket/create-listing" element={<CreateListing />} />
        <Route path="/farmmarket/my-listings" element={<MyListings />} />
        <Route path="/farmmarket/my-enquiries" element={<MyEnquiries />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={BUSINESS_ROLES} />}>
        <Route path="/farmtech" element={<StoreHome />} />
        <Route path="/farmtech/products" element={<Products />} />
        <Route path="/farmtech/products/:id" element={<ProductDetail />} />
        <Route path="/farmtech/cart" element={<Cart />} />
        <Route path="/farmtech/checkout" element={<Checkout />} />
        <Route path="/farmtech/my-orders" element={<MyOrders />} />
      </Route>

      <Route element={<ProtectedRoute allowedRoles={ALL_ROLES} />}>
        <Route path="/chatx" element={<ChatXPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
