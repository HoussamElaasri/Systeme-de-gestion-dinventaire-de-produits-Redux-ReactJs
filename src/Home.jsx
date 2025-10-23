import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

import { useDispatch, useSelector } from "react-redux";
import { ajouter } from "./actions";
import { supprimer } from "./actions";
import { Link } from "react-router-dom";

export default function Home() {
  const [nom, setnom] = useState("");
  const [prix, setprix] = useState(0);
  const [quantite, setquantite] = useState(0);

  const produits = useSelector((data) => data.produits);
  const dispatch = useDispatch();

  const totale = produits.reduce((total,p)=>{
      total+=(p.prix*p.quantite)
    return parseFloat(total)
  },0)

  function ajouter_prod(e) {
    e.preventDefault();
    const lastid = produits[produits.length - 1].id + 1;
    dispatch(
      ajouter({
        id: lastid,
        nom,
        prix,
        quantite,
      })
    );
  }

  return (
    <div>
      <h1>Ajouter un produit</h1>
      <Form
        className="bg-dark text-white m-4 p-4 rounded-5"
        onSubmit={ajouter_prod}
      >
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Nom produit</Form.Label>
          <Form.Control
            type="text"
            placeholder="type here ......."
            onChange={(e) => setnom(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>prix</Form.Label>
          <Form.Control
            type="text"
            placeholder="type here ......."
            onChange={(e) => setprix(parseFloat(e.target.value))}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>quantite</Form.Label>
          <Form.Control
            type="text"
            placeholder="type here ......."
            onChange={(e) => setquantite(parseInt(e.target.value))}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>

      <h1>List des produits :</h1>
      <h2>Total prix : {totale}</h2>

      <div className="container-fluid py-4">
        <h1 className="h4 mb-3">Liste des produits</h1>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Nom</th>
                <th scope="col" className="text-end">
                  Prix
                </th>
                <th scope="col" className="text-end">
                  Quantité
                </th>
                <th scope="col" className="text-center">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody id="produits-body">
              {produits.map((p, i) => {
                return( <tr key={i}>
                  <th scope="row">{p.id}</th>
                  <td>{p.nom}</td>
                  <td className="text-end">{p.prix}</td>
                  <td className="text-end">{p.quantite}</td>
                  <td className="text-center">
                    <Link
                      className="btn btn-sm btn-outline-primary me-1 btn-modifier" to={"/modifier/"+p.id}>
                      Modifier
                    </Link>
                    <button
                      className="btn btn-sm btn-outline-danger btn-supprimer"
                      onClick={()=>dispatch(supprimer(p.id))}
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>)
              })}
              {/* <tr data-id="1">
            <th scope="row">1</th>
            <td>Stylo Bleu</td>
            <td className="text-end">1.200</td>
            <td className="text-end">50</td>
            <td className="text-center">
              <button className="btn btn-sm btn-outline-primary me-1 btn-modifier" data-id="1">Modifier</button>
              <button className="btn btn-sm btn-outline-danger btn-supprimer" data-id="1">Supprimer</button>
            </td>
          </tr>
           */}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
