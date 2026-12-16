import React from 'react'
// import { Link } from 'react-router-dom'

export default function Navbar(props) {
  return (
    <>
    <nav className={`navbar md:navbar-expand bg-${props.mode}`} data-bs-theme={`${props.mode}`}>
  <div className="container-fluid">
    <button className="btn-icon navbar-toggler" type="button" data-bs-toggle="drawer" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" aria-hidden="true"></span>
    </button>
    <dialog className="drawer drawer-end bg-dark text-white" id="navbarTogglerDemo01" aria-labelledby="navbarTogglerDemo01Label">
      <div className="drawer-header">
        <h5 className="drawer-title" id="navbarTogglerDemo01Label">Hidden brand</h5>
        <button type="button" className="btn-close btn-close-white" data-bs-dismiss="drawer" aria-label="Close"></button>
      </div>
      <div className="drawer-body">
        <a className="navbar-brand" href="#">TextUtils</a>
        <ul className="navbar-nav me-auto mb-2 md:mb-0">
          <li className="nav-item"><a className="nav-link active" aria-current="page" href="#">Home</a></li>
          {/* <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li> */}
          
        </ul>
        <div className="form-field">
          <div className="switch">
            <input type="checkbox" onClick={props.toggleMode} value="" id="switchMdLabel" role="switch" switch/>
          </div>
          <label htmlFor="switchMdLabel">Enable Dark Mode</label>
        </div>
        <form className="d-flex" role="search">
          <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
          <button className="btn-outline theme-success" type="submit">Search</button>
        </form>
        
      </div>
    </dialog>
  </div>
</nav>
    </>
  )
}
