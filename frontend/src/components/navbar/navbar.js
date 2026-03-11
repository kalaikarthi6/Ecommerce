import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';


export const Main = () => {
    return (
        <>
            <Navbar className="nav2line">
                <Container fluid>
                    <Nav>
                        <Nav.Link href="#all" style={{ color: "white" }}>All</Nav.Link>
                        <Nav.Link href="#mxplayer" style={{ color: "white" }}>MX Player</Nav.Link>
                        <Nav.Link href="#sell" style={{ color: "white" }}>Sell</Nav.Link>
                        <Nav.Link href="#bestsellers" style={{ color: "white" }}>Bestsellers</Nav.Link>
                        <Nav.Link href="#mobiles" style={{ color: "white" }}>Mobiles</Nav.Link>
                        <Nav.Link href="#today'sdeals" style={{ color: "white" }}>Today's Deals</Nav.Link>
                        <Nav.Link href="#customerservice" style={{ color: "white" }}>Customer Service</Nav.Link>
                        <Nav.Link href="#newreleases" style={{ color: "white" }}>New Releases</Nav.Link>
                        <Nav.Link href="#prime" style={{ color: "white" }}>Prime</Nav.Link>
                        <Nav.Link href="#fashion" style={{ color: "white" }}>Fashion</Nav.Link>
                        <Nav.Link href="#amazonpay" style={{ color: "white" }}>Amazon Pay</Nav.Link>
                        <Nav.Link href="#electronics" style={{ color: "white" }}> Electronics</Nav.Link>
                        <Nav.Link href="#home&kitchens" style={{ color: "white" }}>Home & Kitchen</Nav.Link>
                        <Nav.Link href="#computers" style={{ color: "white" }}>Computers</Nav.Link>
                        <Nav.Link href="#books" style={{ color: "white" }}>Books</Nav.Link>
                    </Nav>


                </Container>
            </Navbar>
        </>
    )
}