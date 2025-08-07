import ReactDOM from 'react-dom/client'
import App from './pages/App'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './pages/Login.tsx'
import Register from './pages/Register'
import CommentView from './pages/CommentView'
import ForumPage from './pages/ForumPage'
import AddPostSite from './pages/AddPostSite'
import UserPage from './pages/UserPage.tsx'
import ErrorBoundary from './helper/ErrorBoundary.tsx'

ReactDOM.createRoot(document.getElementById('root')!).render(
  //<React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary>
      <Routes>
          <Route path='/' element={<App/>}/>
          <Route path='/comment/:commentId' element={<CommentView/>}/>
          <Route path='login' element={<Login/>}/>
          <Route path='register' element={<Register/>}/>
          <Route path='/Forum/GetById/:forumId' element={<ForumPage/>}/>
          <Route path='/AddPost/:forumId' element={<AddPostSite/>}/>
          <Route path='/userProfile' element={<UserPage/>}/>
        </Routes>
      </ErrorBoundary>
    </BrowserRouter>
  //</React.StrictMode>,
)
