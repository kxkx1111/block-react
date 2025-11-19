import React from 'react'
import { Container,Navbar,Nav } from 'react-bootstrap'
import { NavLink } from 'react-router'
const Header = () => {
  return (
   <Navbar bg="dark" data-bs-theme="dark" fixed='top'>
        <Container>
          <Navbar.Brand href="/">Myat Ko Ko</Navbar.Brand>
          <Nav className="me-auto">
            <NavLink className={({isActive}) => isActive? 'mx-2 text-decoration-none text-prime' : 'mx-2 text-decoration-none text-light'} to={'/'}> Home </NavLink>
            <NavLink className={({isActive}) => isActive? 'mx-2 text-decoration-none text-prime' : 'mx-2 text-decoration-none text-light'} to={'add-blog'}> Add blogs</NavLink>
          </Nav>
        </Container>
      </Navbar>
  )
}

export default Header