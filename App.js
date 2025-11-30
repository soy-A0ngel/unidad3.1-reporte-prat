import React, {useState} from 'react';
import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {Modal, ModalBody, ModalHeader, ModalFooter} from 'reactstrap';

function App() {

  const dataAlumnos = [
    { id: 1, nombre: "Angel", edad: 21 },
    { id: 2, nombre: "Edi", edad: 20 },
    { id: 3, nombre: "Belen", edad: 20 },
    { id: 4, nombre: "Vanni", edad: 21 },
    { id: 5, nombre: "Alan", edad: 22 },
    { id: 6, nombre: "Reynaldo", edad: 23 },
    { id: 7, nombre: "Cynthia", edad: 20 },
    { id: 8, nombre: "Made", edad: 22 },
    { id: 9, nombre: "Juan", edad: 22 },
    { id: 10, nombre: "Yoselin", edad: 22 },
  ];

  const [data, setData] = useState(dataAlumnos);
  const [modalEditar, setModalEditar] = useState(false);
  const [modalEliminar, setModalEliminar] = useState(false);
  const [modalInsertar, setModalInsertar] = useState(false);

  const [alumnosSeleccionado, setAlumnosSeleccionado] = useState({
    id: '',
    nombre: '',
    edad: ''
  });

  const seleccionarAlumnos=(elemento, caso)=>{
setAlumnosSeleccionado(elemento);
(caso==='Editar')?setModalEditar(true):setModalEliminar(true)
  }

  const handleChange=e=>{
    const {name, value}=e.target;
    setAlumnosSeleccionado((prevState)=>({
      ...prevState,
      [name]: value
    }));
  }

  const editar=()=>{
    var dataNueva=data;
    dataNueva.map(alumnos=>{
      if(alumnos.id===alumnosSeleccionado.id){
        alumnos.edad=alumnosSeleccionado.edad;
        alumnos.nombre=alumnosSeleccionado.nombre;
      }
    });
    setData(dataNueva);
    setModalEditar(false);
  }

  const eliminar =()=>{
    setData(data.filter(alumnos=>alumnos.id!==alumnosSeleccionado.id));
    setModalEliminar(false);
  }

  const abrirModalInsertar=()=>{
    setAlumnosSeleccionado(null);
    setModalInsertar(true);
  }

  const insertar =()=>{
    var valorInsertar=alumnosSeleccionado;
    valorInsertar.id=data[data.length-1].id+1;
    var dataNueva = data;
    dataNueva.push(valorInsertar);
    setData(dataNueva);
    setModalInsertar(false);
  }

  return (
    <div className="App">
      <h2>Estudiante de ingenieria de sistemas computacionales (2025)</h2>
      <br />
    <button className="btn btn-success" onClick={()=>abrirModalInsertar()}>Insertar</button>
    <br /><br />
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {data.map(elemento=>(
            <tr>
              <td>{elemento.id}</td>
              <td>{elemento.nombre}</td>
              <td>{elemento.edad}</td>
              <td><button className="btn btn-primary" onClick={()=>seleccionarAlumnos(elemento, 'Editar')}>Editar</button> {"   "} 
              <button className="btn btn-danger" onClick={()=>seleccionarAlumnos(elemento, 'Eliminar')}>Eliminar</button></td>
            </tr>
          ))
          }
        </tbody>
      </table>

      <Modal isOpen={modalEditar}>
        <ModalHeader>
          <div>
            <h3>Editar Alumnos</h3>
          </div>
        </ModalHeader>
        <ModalBody>
          <div className="form-group">
            <label>ID</label>
            <input
              className="form-control"
              readOnly
              type="text"
              name="id"
              value={alumnosSeleccionado && alumnosSeleccionado.id}
            />
            <br />

            <label>Alumnos</label>
            <input
              className="form-control"
              type="text"
              name="nombre"
              value={alumnosSeleccionado && alumnosSeleccionado.nombre}
              onChange={handleChange}
            />
            <br />

            <label>Edad</label>
            <input
              className="form-control"
              type="text"
              name="edad"
              value={alumnosSeleccionado && alumnosSeleccionado.minutos}
              onChange={handleChange}
            />
            <br />
          </div>
        </ModalBody>
        <ModalFooter>
          <button className="btn btn-primary" onClick={()=>editar()}>
            Actualizar
          </button>
          <button
            className="btn btn-danger"
            onClick={()=>setModalEditar(false)}
          >
            Cancelar
          </button>
        </ModalFooter>
      </Modal>


      <Modal isOpen={modalEliminar}>
        <ModalBody>
          Estás Seguro que deseas eliminar el alumnos {alumnosSeleccionado && alumnosSeleccionado.nombre}
        </ModalBody>
        <ModalFooter>
          <button className="btn btn-danger" onClick={()=>eliminar()}>
            Sí
          </button>
          <button
            className="btn btn-secondary"
            onClick={()=>setModalEliminar(false)}
          >
            No
          </button>
        </ModalFooter>
      </Modal>


        <Modal isOpen={modalInsertar}>
        <ModalHeader>
          <div>
            <h3>Insertar Alumnos</h3>
          </div>
        </ModalHeader>
        <ModalBody>
          <div className="form-group">
            <label>ID</label>
            <input
              className="form-control"
              readOnly
              type="text"
              name="id"
              value={data[data.length-1].id+1}
            />
            <br />

            <label>Alumnos</label>
            <input
              className="form-control"
              type="text"
              name="nombre"
              value={alumnosSeleccionado ? alumnosSeleccionado.nombre: ''}
              onChange={handleChange}
            />
            <br />

            <label>Edad</label>
            <input
              className="form-control"
              type="text"
              name="edad"
              value={alumnosSeleccionado ? alumnosSeleccionado.minutos: ''}
              onChange={handleChange}
            />
            <br />
          </div>
        </ModalBody>
        <ModalFooter>
          <button className="btn btn-primary"
          onClick={()=>insertar()}>
            Insertar
          </button>
          <button
            className="btn btn-danger"
            onClick={()=>setModalInsertar(false)}
          >
            Cancelar
          </button>
        </ModalFooter>
      </Modal>
    </div>
  );
}

export default App;

