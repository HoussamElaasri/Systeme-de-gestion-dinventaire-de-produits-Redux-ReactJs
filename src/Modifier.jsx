import { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useNavigate, useParams } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { modifier } from "./actions"


export default function Modifier() {
    const {id} = useParams()
    const produit = useSelector(data=>data.produits.find(p=>p.id===parseInt(id)))
    const dispatch = useDispatch()
    const Navigate = useNavigate()

    const [nom, setnom] = useState(produit.nom);
  const [prix, setprix] = useState(produit.prix);
  const [quantite, setquantite] = useState(produit.quantite);

     function modifier_prod(e){
         e.preventDefault()
         dispatch(modifier({
            id : parseInt(id),
            nom,prix,quantite
         }))
         Navigate('/')
       }

  return (
    <div>
              <h1>Ajouter un produit</h1>
      <Form
        className="bg-dark text-white m-4 p-4 rounded-5"
        onSubmit={modifier_prod}
      >
        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>Nom produit</Form.Label>
          <Form.Control
            type="text"
            placeholder="type here ......."
            value={nom}
            onChange={(e) => setnom(e.target.value)}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>prix</Form.Label>
          <Form.Control
            type="text"
            placeholder="type here ......."
            value={prix}

            onChange={(e) => setprix(parseFloat(e.target.value))}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formBasicEmail">
          <Form.Label>quantite</Form.Label>
          <Form.Control
            type="text"
            placeholder="type here ......."
            value={quantite}

            onChange={(e) => setquantite(parseInt(e.target.value))}
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Submit
        </Button>
      </Form>
    </div>
  )
}
