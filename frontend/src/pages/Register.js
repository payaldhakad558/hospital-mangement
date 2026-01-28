import API from "../services/api";

export default function Register() {
  const submit = async (e) => {
    e.preventDefault();
    const f = e.target;
    await API.post("/register", {
      name: f.name.value,
      email: f.email.value,
      password: f.password.value,
      role: f.role.value
    });
    alert("Registered");
  };

  return (
    <form onSubmit={submit}>
      <input name="name" placeholder="Name" required />
      <input name="email" placeholder="Email" required />
      <input name="password" type="password" required />
      <select name="role">
        <option value="patient">Patient</option>
        <option value="doctor">Doctor</option>
      </select>
      <button>Register</button>
    </form>
  );
}
