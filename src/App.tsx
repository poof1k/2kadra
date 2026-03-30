import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { AboutPage } from './pages/AboutPage'
import { AccountPage } from './pages/AccountPage'
import { AuthorsPage } from './pages/AuthorsPage'
import { ClipsPage } from './pages/ClipsPage'
import { FilmPage } from './pages/FilmPage'
import { GenreDramaPage } from './pages/GenreDramaPage'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { PartnersPage } from './pages/PartnersPage'
import { RegisterPage } from './pages/RegisterPage'
import { SectionsPage } from './pages/SectionsPage'
import { ShowsPage } from './pages/ShowsPage'
import { MyVideosPage } from './pages/MyVideosPage'
import { UploadVideoPage } from './pages/UploadVideoPage'
import { UserProfilePage } from './pages/UserProfilePage'
import { WatchPage } from './pages/WatchPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/clips" element={<ClipsPage />} />
        <Route path="/shows" element={<ShowsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/account/videos" element={<MyVideosPage />} />
        <Route path="/account" element={<AccountPage />} />
        <Route path="/u/:userId" element={<UserProfilePage />} />
        <Route path="/upload" element={<UploadVideoPage />} />
        <Route path="/watch/:videoId" element={<WatchPage />} />
        <Route path="/film/:filmId" element={<FilmPage />} />
        <Route path="/sections" element={<SectionsPage />} />
        <Route path="/drama" element={<GenreDramaPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/partners" element={<PartnersPage />} />
        <Route path="/authors" element={<AuthorsPage />} />
      </Routes>
    </BrowserRouter>
  )
}
