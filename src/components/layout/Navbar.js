'use client'

import { useEffect, useState } from 'react'

import {
  FaBars,
  FaTimes,
  FaChevronDown
} from 'react-icons/fa'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import './Navbar.css'

export default function Navbar() {

  const [menuOpen,setMenuOpen]
  = useState(false)
  const [busMenuOpen, setBusMenuOpen] = useState(false)
  const [scrolled,setScrolled]
  = useState(false)
  const pathname = usePathname()
  useEffect(()=>{

    const handleScroll = ()=>{

      setScrolled(
        window.scrollY > 30
      )

    }

    window.addEventListener(
      'scroll',
      handleScroll
    )

    return ()=>window.removeEventListener(
      'scroll',
      handleScroll
    )

  },[])
  // LOCK BODY SCROLL

  useEffect(()=>{

    if(menuOpen){

      document.body.style.overflow =
      'hidden'

    }else{

      document.body.style.overflow =
      'auto'

    }

  },[menuOpen])

  return (

    <>
          <div className="topbar">

        <span>
          📞 +919933451775
        </span>

        <span>
          ✉ hilltourismslg@gmail.com
        </span>

      </div>
    <nav
        className={
          scrolled
          ? 'navbar navbar-scrolled'
          : 'navbar'
        }
      >

      <div className="navbar-container">


      <Link href="/" className="logo" aria-label="Hill Tourism home">
        <img
          src="/hilltourism-logo.webp"
          alt="Hill Tourism"
          className="navbar-logo"
        />
      </Link>


        {/* DESKTOP LINKS */}

        <ul className="nav-links">

          <li>
              <Link
                href="/"
                className={
                  pathname === '/'
                    ? 'nav-active'
                    : ''
                }
              >
                Home
              </Link>
          </li>

          <li>
            <Link
              href="/tours"
              className={
                pathname.startsWith('/tours')
                  ? 'nav-active'
                  : ''
              }
            >
              Tours
            </Link>
          </li>

          <li>
            <Link
              href="/destinations"
              className={
                pathname.startsWith('/destinations')
                  ? 'nav-active'
                  : ''
              }
            >
              Destinations
            </Link>
          </li>

          <li className="nav-dropdown">
            <div className="nav-dropdown-trigger">
              <Link
                href="/bus-tickets"
                className={
                  pathname.startsWith('/bus-tickets')
                    ? 'nav-active'
                    : ''
                }
              >
                Bus Tickets
              </Link>

              <button
                type="button"
                className="nav-dropdown-arrow"
                aria-label="Toggle bus ticket destinations"
                aria-expanded={busMenuOpen}
                onClick={() => setBusMenuOpen(!busMenuOpen)}
              >
                <FaChevronDown />
              </button>
            </div>

            <div className={`nav-dropdown-menu ${busMenuOpen ? 'dropdown-open' : ''}`}>
              <Link
                href="/bus-tickets/kolkata"
                onClick={() => setBusMenuOpen(false)}
              >
                Siliguri to Kolkata
              </Link>

              <Link
                href="/bus-tickets/guwahati"
                onClick={() => setBusMenuOpen(false)}
              >
                Siliguri to Guwahati
              </Link>
            </div>
          </li>


          <li>
            <Link
              href="/about"
              className={
                pathname === '/about'
                  ? 'nav-active'
                  : ''
              }
            >
              About
            </Link>
          </li>

          <li>
          <Link
            href="/contact"
            className={
              pathname === '/contact'
                ? 'nav-active'
                : ''
            }
          >
            Contact
          </Link>
          </li>

        </ul>

        {/* <button className="nav-btn">
          Login
        </button> */}

        {/* MOBILE ICON */}

        <div
          className="menu-icon"
          onClick={()=>
            setMenuOpen(!menuOpen)
          }
        >

          {
            menuOpen
            ? <FaTimes />
            : <FaBars />
          }

        </div>

      </div>

    </nav>

  
    {/* OVERLAY */}

    <div
      className={
        menuOpen
        ? 'mobile-overlay active'
        : 'mobile-overlay'
      }
      onClick={()=>
        setMenuOpen(false)
      }
    />

    {/* SIDEBAR */}

    <aside
      className={
        menuOpen
        ? 'mobile-sidebar active'
        : 'mobile-sidebar'
      }
    >

      <div className="mobile-header">

        <h2>
          Hill<span>Tourism</span>
        </h2>

        <p>
          Explore the world
        </p>

      </div>

          <Link
          href="/"
          className={
            pathname === '/'
              ? 'mobile-active'
              : ''
          }
          onClick={()=>setMenuOpen(false)}
        >
          Home
        </Link>

        <Link
          href="/tours"
          className={
            pathname.startsWith('/tours')
              ? 'mobile-active'
              : ''
          }
          onClick={()=>setMenuOpen(false)}
        >
          Tours
        </Link>

        <Link
          href="/destinations"
          className={
            pathname.startsWith('/destinations')
              ? 'mobile-active'
              : ''
          }
          onClick={()=>setMenuOpen(false)}
        >
          Destinations
        </Link>


        <div className="mobile-bus-menu">
          <div className="mobile-bus-menu-row">
            <Link
              href="/bus-tickets"
              className={
                pathname === '/bus-tickets' ? 'mobile-active' : ''
              }
              onClick={() => setMenuOpen(false)}
            >
              Bus Tickets
            </Link>

            <button
              type="button"
              className="mobile-bus-arrow"
              aria-label="Toggle bus ticket destinations"
              aria-expanded={busMenuOpen}
              onClick={() => setBusMenuOpen(!busMenuOpen)}
            >
              <FaChevronDown
                className={busMenuOpen ? 'arrow-rotated' : ''}
              />
            </button>
          </div>

          <div className={`mobile-bus-submenu ${busMenuOpen ? 'submenu-open' : ''}`}>
            <Link
              href="/bus-tickets/kolkata"
              className={
                pathname === '/bus-tickets/kolkata' ? 'mobile-active' : ''
              }
              onClick={() => {
                setMenuOpen(false)
                setBusMenuOpen(false)
              }}
            >
              Siliguri to Kolkata
            </Link>

            <Link
              href="/bus-tickets/guwahati"
              className={
                pathname === '/bus-tickets/guwahati' ? 'mobile-active' : ''
              }
              onClick={() => {
                setMenuOpen(false)
                setBusMenuOpen(false)
              }}
            >
              Siliguri to Guwahati
            </Link>
          </div>
        </div>


          <Link
            href="/about"
            className={
              pathname === '/about'
                ? 'mobile-active'
                : ''
            }
            onClick={()=>setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className={
              pathname === '/contact'
                ? 'mobile-active'
                : ''
            }
            onClick={()=>setMenuOpen(false)}
          >
            Contact
          </Link>

  
    </aside>

    </>

  )
}