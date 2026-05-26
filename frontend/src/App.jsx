import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import ProtectedRoute from './components/ProtectedRoute'
import { AuthProvider } from './context/AuthContext'
import { FilterProvider } from './context/FilterContext'
import Account from './pages/Account'
import Applications from './pages/Applications'
import Dashboard from './pages/Dashboard'
import Login from './pages/Login'
import PhotoshootDetails from './pages/PhotoshootDetails'
import PhotoshootForm from './pages/PhotoshootForm'
import PhotoshootsList from './pages/PhotoshootsList'
import Profile from './pages/Profile'
import Profiles from './pages/Profiles'
import Register from './pages/Register'
import ShowcaseDetails from './pages/ShowcaseDetails'
import ShowcaseForm from './pages/ShowcaseForm'
import ShowcasesList from './pages/ShowcasesList'
import StyleTags from './pages/StyleTags'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <FilterProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/photoshoots" element={<PhotoshootsList />} />
            <Route path="/profiles" element={<Profiles />} />
            <Route path="/photoshoots/:id" element={<PhotoshootDetails />} />
            <Route path="/showcases" element={<ShowcasesList />} />
            <Route path="/showcases/:id" element={<ShowcaseDetails />} />
            <Route path="/style-tags" element={<StyleTags />} />
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/photoshoots/new"
              element={
                <ProtectedRoute>
                  <PhotoshootForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/photoshoots/:id/edit"
              element={
                <ProtectedRoute>
                  <PhotoshootForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/applications"
              element={
                <ProtectedRoute>
                  <Applications />
                </ProtectedRoute>
              }
            />
            <Route
              path="/showcases/new"
              element={
                <ProtectedRoute>
                  <ShowcaseForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/showcases/:id/edit"
              element={
                <ProtectedRoute>
                  <ShowcaseForm />
                </ProtectedRoute>
              }
            />
            <Route
              path="/account"
              element={
                <ProtectedRoute>
                  <Account />
                </ProtectedRoute>
              }
            />
          </Routes>
        </FilterProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
