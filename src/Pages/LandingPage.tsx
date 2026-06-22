import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Image from 'react-bootstrap/Image';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Carousel from 'react-bootstrap/Carousel';
import person1 from '../assets/image/western-man-4975942-4159828 1.png';
import person2 from '../assets/image/western-wman-4975942-4159828 2.png';
import person3 from '../assets/image/western-mark-4975942-4159828 3.png';
import person4 from '../assets/image/3237f5f8-350d-4b56-a25c-3ebb1df9f4f1.jpeg';
import person5 from '../assets/image/28e8eca3-a490-42e2-b004-5d4c4eee5581.jpeg';
import heroImg from '../assets/image/business-people-discussing-business-idea.png';
import spotifyLogo from '../assets/image/Vector(1).png';
import slackLogo from '../assets/image/Company logo.png';
import dropboxLogo from '../assets/image/logo.png';
import zoomLogo from '../assets/image/Company.png';
import designImg from '../assets/image/designer-team-working-on-creative-design.png';
import bizImg from '../assets/image/businessman-analyzing-data.png';
import arrowImg from '../assets/image/Arrow 1.svg';
import supportImg from '../assets/image/customer-support.png';
import "./LandingPage.css"

const persons = [
  { src: person1, name: "Andrew Rathore" },
  { src: person2, name: "Vera Duncan" },
  { src: person3, name: "Mark Smith" },
  { src: person4, name: "Another man" },
  { src: person5, name: "Another woman" },
];

const LandingPage = () => {
  return (
    <>
      {/* Navbar */}
    <Navbar expand="lg" bg="white">
            <Container>
            <Navbar.Brand href="#" className="fw-bold">Digital Agency</Navbar.Brand>
            <Navbar.Toggle aria-controls="navbarNav" />
            <Navbar.Collapse id="navbarNav">
                <Nav className="ms-auto">
                <Nav.Link as={Link} to="/">Home</Nav.Link>
                <Nav.Link as={Link} to="/about">About</Nav.Link>
                <Nav.Link as={Link} to="/testimonials">Testimonials</Nav.Link>
                <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
                </Nav>
            </Navbar.Collapse>
            </Container>
        </Navbar>

      {/* Hero */}
    <div className="conti"><div className="left"></div></div>
        <div className="hero mx-md-5">
            <Row className="container g-0 bg-white text-dark mt-5 align-items-center">
            <Col md={6} className="p-6 ps-md-5 d-flex d-lg-block flex-column align-items-center">
                <h2 className="text-black fw-bold lh-1 fs-1 text-capitalize text-md-start text-center w-75">
                Building Digital Products, brands &amp; Experience
                </h2>
                <p className="text-lowercase lh-sm fs-6 fw-light text-md-start text-center w-75">
                Digital Agency is your online team mangement tool that easy and prompt
                </p>
                <Button className="key p-2">Contact Us</Button>
            </Col>
            <Col md={6} className="mb-md-0 p-md-4">
                <Image src={heroImg} className="w-100" fluid alt="business-people" />
            </Col>
            </Row>
        </div>

      {/* Trusted Companies */}
    <section>
            <Container className="text-center my-5">
            <h2 className="mb-5 text-lowercase fs-5 fw-light text-body-tertiary">Trusted by 4,000+ companies</h2>
            <Row className="container d-flex align-items-center justify-content-center bg-light text-dark trusted-logo">
                <Col xs={3}><Image src={spotifyLogo} alt="spotify" fluid className="photo logo-img" /></Col>
                <Col xs={3}><Image src={slackLogo} alt="slack" fluid className="logo-img" /></Col>
                <Col xs={3}><Image src={dropboxLogo} alt="dropbox" fluid className="logo-img" /></Col>
                <Col xs={3}><Image src={zoomLogo} alt="zoom" fluid className="logo-img" /></Col>
            </Row>
            </Container>
    </section>

      {/* Branding & Design System */}
    <section className="container">
        <Row className="container bg-white text-dark mt-5 d-flex align-items-center mx-md-5">
            <Col md={6} className="mb-md-0 p-md-4 order-2 order-md-1">
                <Image src={designImg} className="w-100 bg-white" fluid alt="couple" />
            </Col>
            <Col md={6} className="p-4 ps-md-5 order-1 order-md-2 d-flex flex-column align-items-center mt-5 text-md-start">
                <h2 className="text-black fw-bold lh-1 fs-1 text-capitalize text-md-start text-center w-75">
                Branding &amp; Design system
                </h2>
                <p className="text-lowercase lh-sm fs-6 fw-light text-md-start text-center w-75">
                Commonly used in the graphic, print &amp; publishing industris for previewing visual layout and mockups
                </p>
                <Image src={arrowImg} alt="arrow" className="arrow-icon mt-3 bg-white" />
            </Col>
            </Row>
    </section>

      {/* Custom & Plugin Development */}
    <section className="container position-relative">
            <div className="conti"><div className="right"></div></div>
            <Row className="container bg-white text-dark mt-5 d-flex align-items-center">
            <Col md={6} className="p-4 ps-md-5 order-1 order-md-2 d-flex flex-column align-items-center mt-5 text-md-start">
                <h2 className="text-black fw-bold lh-1 fs-1 text-capitalize text-md-start text-center w-75">
                Custom &amp; Plugin Development
                </h2>
                <p className="text-lowercase lh-sm fs-6 fw-light text-md-start text-center w-75">
                Commonly used in the graphic, print &amp; publishing industries for previewing visual layout and mockups
                </p>
                <Image src={arrowImg} alt="arrow" className="arrow-icon mt-3 bg-white" />
            </Col>
            <Col md={6} className="mb-md-0 p-md-4 order-1 order-md-2">
                <Image src={bizImg} className="w-100 bg-white" fluid alt="businessman" />
            </Col>
            </Row>
    </section>

      {/* Testimonials */}
    <section className="container">
            <div className="text-center my-5">
            <h6 className="fs-6">TESTIMONIALS</h6>
            <h2 className=" text-black fw-bold lh-1 fs-1 text-capitalize mb-3 mx-auto w-50 w-md-50 ">
                Read What Other have to Say
            </h2>
            <Carousel variant="dark" interval={null} indicators={true} className="d-md-none mt-5">
                {persons.map((person, i) => (
                <Carousel.Item key={i}>
                    <Card bg="light" className="mx-auto custom-card" style={{ width: '18rem' }}>
                    <Card.Img variant="top" src={person.src} className="mx-auto w-50" alt={person.name} />
                    <Card.Body>
                        <Card.Title className="text-center">{person.name}</Card.Title>
                        <Card.Text className="text-center">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Card.Text>
                    </Card.Body>
                    </Card>
                </Carousel.Item>
                ))}
            </Carousel>
        <Carousel variant="dark" interval={null} className="d-none d-md-block mt-5">
                {[0, 1, 2].map((startIndex) => (
                <Carousel.Item key={startIndex}>
                    <Row className="mx-5">
                    {persons.slice(startIndex, startIndex + 3).map((person, i) => (
                        <Col key={i} md={4}>
                        <Card bg="light" className="text-center mb-5">
                            <Card.Img variant="top" src={person.src} className="mx-auto w-50" alt={person.name} />
                            <Card.Body>
                            <Card.Title>{person.name}</Card.Title>
                            <Card.Text>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Card.Text>
                            </Card.Body>
                        </Card>
                        </Col>
                    ))}
                    </Row>
                </Carousel.Item>
                ))}
        </Carousel>
        </div>
    </section>

      {/* Be a part */}
        <section>
            <Container className="bg-light">
            <Row className="container mx-md-5 my-5">
                <Col md={6} className="mb-md-0 p-md-4">
                <Image src={supportImg} className="w-100 d-none d-md-block" fluid alt="business-people" />
                </Col>
                <Col md={6} className="p-5 ps-md-5 d-flex d-lg-block flex-column align-items-center mt-5">
                <h2 className="text-black fw-bold lh-1 fs-1 text-capitalize text-md-start text-center w-75">
                    Be a part of the next big thing
                </h2>
                <p className="text-lowercase lh-sm fs-6 fw-light text-md-start text-center w-75">
                    We work with Brands, Startups, to SMEs. Collaborate for more impact and growth
                </p>
                <Button className="key p-2">Contact Us</Button>
                </Col>
            </Row>
            </Container>
        </section>

      {/* Footer */}
        <footer>
            <div className="bg-light text-dark pt-5 pb-3 border-top">
            <Container>
                <Row className="text-center">
                <Col xs={12} md={3} className="mb-4 mb-md-0">
                    <h5 className="fw-bold fs-1 text-capitalize mb-5">Digital Agency</h5>
                    <p>Building digital products, brands &amp; experience</p>
                </Col>
                <Col xs={12} md={3} className="mb-4 mb-md-0">
                    <h5 className="fw-bold fs-1 text-capitalize mb-5">Resources</h5>
                    <ul className="list-unstyled">{["Guides", "Blog", "Customer Stories", "Glossary"].map(item => <li key={item}>{item}</li>)}</ul>
                </Col>
                <Col xs={12} md={3} className="mb-4 mb-md-0">
                    <h5 className="fw-bold fs-1 text-capitalize mb-5">Company</h5>
                    <ul className="list-unstyled">{["About Us", "Careers", "Partners", "Contact Us"].map(item => <li key={item}>{item}</li>)}</ul>
                </Col>
                <Col xs={12} md={3} className="mb-4 mb-md-0">
                    <h5 className="fw-bold fs-1 text-capitalize mb-5">Social Media</h5>
                    <ul className="list-unstyled">{["LinkedIn", "Facebook", "Instagram", "Twitter"].map(item => <li key={item}>{item}</li>)}</ul>
                </Col>
                </Row>
                <p className="text-center mt-4">&copy; Matheus. Todos os direitos reservados</p>
            </Container>
            </div>
        </footer>
    </>
    );
};

export default LandingPage;