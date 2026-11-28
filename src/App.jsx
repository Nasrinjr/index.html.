import { useRouter } from './router.jsx'
import { ContactProvider } from './contact.jsx'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import ContactDialog from './components/ContactDialog.jsx'
import Home from './pages/Home.jsx'
import Blog from './pages/Blog.jsx'
import BlogPost from './pages/BlogPost.jsx'
import About from './pages/About.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const { path } = useRouter()

  let page = <NotFound />
  if (path === '/' || path === '') page = <Home />
  else if (path === '/blog') page = <Blog />
  else if (path.startsWith('/blog/')) page = <BlogPost slug={decodeURIComponent(path.slice('/blog/'.length))} />
  else if (path === '/about') page = <About />

  return (
    <ContactProvider>
      <a className="skip-link" href="#main">
        پرش به محتوای اصلی
      </a>
      <Header />
      <main id="main">{page}</main>
      <Footer />
      <ContactDialog />
    </ContactProvider>
  )
}
