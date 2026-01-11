import React, { useEffect, useState } from "react";
import EmployeeService from "../service/EmployeeService";
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css";
import { FaPlus, FaTrash, FaEdit } from "react-icons/fa";

const ListEmployeeComponent = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [editingId, setEditingId] = useState(null);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {
    EmployeeService.getAllEmployees()
      .then((res) => setEmployees(res.data))
      .catch((err) => console.error("Erreur fetchEmployees:", err));
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = (e) => {
    e.preventDefault();
    EmployeeService.createEmployee(formData)
      .then((res) => {
        setEmployees([...employees, res.data]);
        setFormData({ firstName: "", lastName: "", email: "" });
        setFeedback("✅ Employé ajouté !");
        setTimeout(() => setFeedback(""), 3000);
      })
      .catch((err) => console.error("Erreur handleAdd:", err));
  };

  const handleDelete = (id) => {
    EmployeeService.deleteEmployee(id)
      .then(() => {
        setEmployees(employees.filter((emp) => emp.id !== id));
        setFeedback("🗑️ Employé supprimé !");
        setTimeout(() => setFeedback(""), 3000);
      })
      .catch((err) => console.error("Erreur handleDelete:", err));
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({
      firstName: emp.firstName,
      lastName: emp.lastName,
      email: emp.email,
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    EmployeeService.updateEmployee(editingId, formData)
      .then((res) => {
        setEmployees(
          employees.map((emp) => (emp.id === editingId ? res.data : emp))
        );
        setEditingId(null);
        setFormData({ firstName: "", lastName: "", email: "" });
        setFeedback("✏️ Employé mis à jour !");
        setTimeout(() => setFeedback(""), 3000);
      })
      .catch((err) => console.error("Erreur handleUpdate:", err));
  };

  const handleCancel = () => {
    setEditingId(null);
    setFormData({ firstName: "", lastName: "", email: "" });
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background:
          "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        padding: "50px 0",
      }}
    >
      <div className="container">
        <div className="card shadow-lg rounded-4 animate__animated animate__fadeIn">
          <div
            className="card-header text-white d-flex justify-content-between align-items-center"
            style={{ backgroundColor: "#4e73df", borderTopLeftRadius: "1rem", borderTopRightRadius: "1rem" }}
          >
            <h4 className="mb-0">👥 Gestion des Employés</h4>
            <small style={{ fontStyle: "italic" }}>(Ajouter, Modifier, Supprimer)</small>
          </div>

          {/* Feedback */}
          {feedback && (
            <div className="alert alert-success text-center m-3 animate__animated animate__fadeIn">
              {feedback}
            </div>
          )}

          <div className="card-body">
            {/* Formulaire */}
            <form onSubmit={editingId ? handleUpdate : handleAdd} className="mb-4">
              <div className="row g-2 align-items-end">
                <div className="col-md">
                  <label className="form-label">Prénom</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="Prénom"
                    className="form-control rounded-pill shadow-sm"
                    required
                  />
                </div>
                <div className="col-md">
                  <label className="form-label">Nom</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Nom"
                    className="form-control rounded-pill shadow-sm"
                    required
                  />
                </div>
                <div className="col-md">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="form-control rounded-pill shadow-sm"
                    required
                  />
                </div>
                <div className="col-md-auto d-flex gap-2">
                  <button type="submit" className="btn btn-success rounded-pill px-4">
                    {editingId ? "✏️ Mettre à jour" : <><FaPlus /> Ajouter</>}
                  </button>
                  {editingId && (
                    <button
                      type="button"
                      className="btn btn-secondary rounded-pill px-4"
                      onClick={handleCancel}
                    >
                      ❌ Annuler
                    </button>
                  )}
                </div>
              </div>
            </form>

            {/* Table stylée */}
            <div className="table-responsive">
              <table className="table table-hover align-middle shadow-sm">
                <thead className="table-light">
                  <tr>
                    <th>#</th>
                    <th>Prénom</th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="text-center text-muted">
                        Aucun employé trouvé
                      </td>
                    </tr>
                  ) : (
                    employees.map((emp) => (
                      <tr key={emp.id} className="align-middle">
                        <td>{emp.id}</td>
                        <td>{emp.firstName}</td>
                        <td>{emp.lastName}</td>
                        <td>{emp.email}</td>
                        <td className="text-center">
                          <button
                            className="btn btn-outline-primary btn-sm me-2"
                            onClick={() => handleEdit(emp)}
                          >
                            <FaEdit />
                          </button>
                          <button
                            className="btn btn-outline-danger btn-sm"
                            onClick={() => handleDelete(emp.id)}
                          >
                            <FaTrash />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card-footer text-center text-muted">
            © 2026 - Tous droits réservés
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListEmployeeComponent;
