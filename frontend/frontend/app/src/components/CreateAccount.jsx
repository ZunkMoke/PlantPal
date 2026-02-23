import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "../css/Master-Style.css";
import logo from "../assets/PlantPal_Logo.png";
import { Link } from 'react-router-dom';


export const CreateAccountForm = ({ setIsLoggedIn }) => {
  // schema for the object being created from the form
  const schema = yup.object().shape({
    email: yup
      .string()
      .email("This is not a valid email!")
      .matches(
        /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
        "Email must be a valid address with a domain"
      )
      .required("Your Email Is Requried"),
    username: yup.string().required(),
    password: yup.string().min(6).max(16).required(),
    confirmPassword: yup
      .string()
      .oneOf([yup.ref("password"), null], "Passwords Don't Match!")
      .required(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors }, // get the messages for the errors
  } = useForm({
    resolver: yupResolver(schema), // resolver from yup to pass the schema in
  });

  /*
    Need to handle this onSubmit we need to take data to backend and
    forward the user to the landing page
  */
  const onSubmit = (data) => {
    console.log(data);
    setIsLoggedIn(true);
  };

  return (
    <div className="login-body">
      <div className="wrapper">
        {/* <img src={logo} alt="App Logo" width="200" /> */}
        <h2>Welcome To Plant Pal!</h2>
        <form className="input-box" onSubmit={handleSubmit(onSubmit)}>
          <input type="email" placeholder="Email" {...register("email")} />
          <p className="error-msg">{errors.email?.message}</p>

          <input type="text" placeholder="Username" {...register("username")} />
          <p className="error-msg">{errors.username?.message}</p>

          <input
            type="password"
            placeholder="Password"
            {...register("password")}
          />
          <p className="error-msg">{errors.password?.message}</p>

          <input
            type="password"
            placeholder="Confirm Password"
            {...register("confirmPassword")}
          />
          <p className="error-msg">{errors.confirmPassword?.message}</p>

          <p id="create_account">
            Already Have An Account? <Link to="/">Login!</Link>
          </p>
          <input className="btn" type="submit" />
        </form>
      </div>
    </div>
  );
};
