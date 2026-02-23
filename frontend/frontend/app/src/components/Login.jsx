import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
//removed data temporarily
import { useNavigate, Link } from "react-router-dom";
import styles from "../css/LoginPage.module.css";

export const LoginForm = () => {
  // schema for object being created from the text boxes
  const schema = yup.object().shape({
    username: yup.string().required("Your username is required!"),
    password: yup
      .string()
      .min(6)
      .max(16)
      .required("Your password is required!"),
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
  const navigate = useNavigate();

  /*const onSubmit = (data) => {
    console.log(data);

  };
  */

  const tempOnSubmit = (data) => {
    console.log("Temp Login:", data);
    navigate("/landing");
  };

  return (
    <div className={styles.loginBody}>
      <div className={styles.wrapper}>
        <h2>Login To Your Account</h2>
        <form className={styles.inputBox} onSubmit={handleSubmit(tempOnSubmit)}>
          <input
            type="text"
            placeholder="Username..."
            {...register("username")}
          ></input>
          <p className={styles.errorMsg}>{errors.username?.message}</p>
          <input
          
            type="password"
            placeholder="Password..."
            {...register("password")}
          ></input>
          <p className={styles.errorMsg}>{errors.password?.message}</p>
          <div>
            <p className={styles.create_account}>
              No Account? <Link to="/createaccount">Create one Here!</Link>
            </p>
          </div>
          <input className={styles.btn} type="submit"></input>
        </form>
      </div>
    </div>
  );
};
