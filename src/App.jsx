
import './App.css'
import Navbar from './components/Header'
import Footer from './components/Footer'
// import Button from './components/Button'
import Badge from 'react-bootstrap/Badge';
import Button from 'react-bootstrap/Button';
import NavbarComponent from './components/NavbarComponent';
import { BsArrowRightCircle } from "react-icons/bs";
import { BsBluetooth } from "react-icons/bs";
import ButtonComponent from './components/ButtonComponent';

function App() {

  const listPersonCompany = [
    {
      name: 'Nguyen Van A', company: 'FPT Software',
      like: [
        { name: 'Football' },
        { name: 'Music' },
        { name: 'Travel' }
      ]
    },
    { name: 'Tran Thi B', company: 'Viettel' },
    { name: 'Le Van C', company: 'VNPT' },
    { name: 'Pham Thi D', company: 'CMC' },
    {
      name: 'Hoang Van E', company: 'TMA', like: [
        { name: 'Football' },
        { name: 'Music' },
        { name: 'Travel' }
      ]
    },
    { name: 'Vu Thi F', company: 'KMS' },
  ]

  console.log(listPersonCompany);
  return (
    <>
      {/* <Navbar /> */}
      <NavbarComponent />
      <div>
        <h1>
          {/* Example heading
          <Badge bg="secondary" as={Button}>
            New
          </Badge>

          <Button as="a" variant="success">
            Button as link <BsArrowRightCircle />
          </Button>

          <BsBluetooth style={{
            color: 'blue', fontSize: '40px'
          }} /> */}

          {/* <div className='d-flex gap-3 mt-5 justify-content-center'>
            <ButtonComponent colorBg='blue' textButton={'Click me'} version={1} />
            <ButtonComponent colorBg='red' version={2} textButton={<BsArrowRightCircle />} requireIcon={true} />
            <ButtonComponent colorBg='green' textButton={<BsArrowRightCircle />} version={2} requireIcon={true} />
          </div> */}

          <ul>
            {listPersonCompany.map((person, mssv) => (
              <li key={mssv} >
                {mssv + 1} - {person.name} - {person.company}
                {person.like?.map((like, index) => (
                  <span key={index} style={{ marginLeft: '10px', padding: '5px 10px', background: '#f1f1f1', borderRadius: '5px' }}>
                    {like.name}
                  </span>
                ))}
              </li>
            ))}
          </ul>

        </h1>
      </div>
      <Footer />
    </>
  )
}

export default App


